"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import {
  CheckCircle2,
  Filter,
  Flame,
  Lock,
  Search,
  Target,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"

type Difficulty = "Gold" | "Silver" | "Bronze"
type AlgorithmTag = "Stack" | "DFS" | "DP" | "BFS" | "Greedy" | "BinarySearch"

interface ProblemItem {
  id: number
  title: string
  difficulty: Difficulty
  tags: AlgorithmTag[]
  solved: boolean
  successRate: number
}

const PROBLEMS: ProblemItem[] = [
  { id: 17298, title: "오큰수", difficulty: "Gold", tags: ["Stack"], solved: true, successRate: 31 },
  { id: 1260, title: "DFS와 BFS", difficulty: "Silver", tags: ["DFS", "BFS"], solved: false, successRate: 53 },
  { id: 1149, title: "RGB거리", difficulty: "Silver", tags: ["DP"], solved: false, successRate: 49 },
  { id: 11053, title: "가장 긴 증가하는 부분 수열", difficulty: "Silver", tags: ["DP", "BinarySearch"], solved: true, successRate: 41 },
  { id: 1931, title: "회의실 배정", difficulty: "Silver", tags: ["Greedy"], solved: false, successRate: 46 },
  { id: 2217, title: "로프", difficulty: "Silver", tags: ["Greedy"], solved: false, successRate: 57 },
  { id: 10828, title: "스택", difficulty: "Bronze", tags: ["Stack"], solved: true, successRate: 69 },
  { id: 1012, title: "유기농 배추", difficulty: "Silver", tags: ["DFS", "BFS"], solved: false, successRate: 42 },
]

const DIFFICULTY_OPTIONS: Array<Difficulty | "All"> = ["All", "Gold", "Silver", "Bronze"]
const TAG_OPTIONS: Array<AlgorithmTag | "All"> = [
  "All",
  "Stack",
  "DFS",
  "DP",
  "BFS",
  "Greedy",
  "BinarySearch",
]

function difficultyClass(diff: Difficulty) {
  if (diff === "Gold") return "bg-yellow-500/15 text-yellow-300 border-yellow-500/30"
  if (diff === "Silver") return "bg-zinc-300/10 text-zinc-200 border-zinc-500/30"
  return "bg-amber-700/15 text-amber-300 border-amber-700/30"
}

export default function ProblemsPage() {
  const [difficulty, setDifficulty] = useState<Difficulty | "All">("All")
  const [tag, setTag] = useState<AlgorithmTag | "All">("All")

  const filtered = useMemo(() => {
    return PROBLEMS.filter((p) => {
      const difficultyMatch = difficulty === "All" || p.difficulty === difficulty
      const tagMatch = tag === "All" || p.tags.includes(tag)
      return difficultyMatch && tagMatch
    })
  }, [difficulty, tag])

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-gradient-to-b from-zinc-950 via-zinc-950 to-black px-6 py-8 text-zinc-100">
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20">
              <Search className="h-5 w-5 text-violet-300" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">문제 탐색</h1>
              <p className="text-sm text-zinc-400">난이도와 알고리즘 유형으로 문제를 빠르게 찾아보세요.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Filter className="h-3.5 w-3.5" />
              난이도
            </div>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTY_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setDifficulty(option)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                    difficulty === option
                      ? "border-violet-400/60 bg-violet-500/20 text-violet-200"
                      : "border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {option === "All" ? "전체" : option}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Target className="h-3.5 w-3.5" />
              유형
            </div>
            <div className="flex flex-wrap gap-2">
              {TAG_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setTag(option)}
                  className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                    tag === option
                      ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                      : "border-zinc-700 bg-zinc-900/50 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200"
                  }`}
                >
                  {option === "All" ? "전체" : option}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((problem) => {
            const content = (
              <div className="group h-full rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-zinc-900">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-zinc-500">#{problem.id}</p>
                    <h2 className="mt-1 text-lg font-semibold text-zinc-100">{problem.title}</h2>
                  </div>
                  {problem.solved ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      해결
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-700/40 px-2.5 py-1 text-xs text-zinc-400">
                      <Lock className="h-3.5 w-3.5" />
                      미해결
                    </span>
                  )}
                </div>

                <div className="mb-4 flex items-center gap-2">
                  <span className={`rounded-full border px-2.5 py-1 text-xs ${difficultyClass(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                  {problem.tags.map((t) => (
                    <span
                      key={`${problem.id}-${t}`}
                      className="rounded-full border border-zinc-700 bg-zinc-800/70 px-2.5 py-1 text-xs text-zinc-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm text-zinc-300">
                  <Flame className="h-4 w-4 text-orange-300" />
                  성공률 <span className="font-semibold text-zinc-100">{problem.successRate}%</span>
                </div>
              </div>
            )

            if (problem.id === 17298) {
              return (
                <Link key={problem.id} href="/" className="block">
                  {content}
                </Link>
              )
            }

            return (
              <button
                key={problem.id}
                type="button"
                onClick={() =>
                  toast({
                    title: "준비 중인 문제",
                    description: `${problem.id}번은 곧 연결될 예정입니다.`,
                  })
                }
                className="text-left"
              >
                {content}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
