"use client"

import {
  CheckCircle2,
  CircleDashed,
  Lock,
  Sparkles,
  Swords,
  Target,
} from "lucide-react"

type StepStatus = "done" | "active" | "locked"

interface RoadmapStep {
  id: number
  title: string
  topics: string
  status: StepStatus
  recommendation?: string
}

const ROADMAP_STEPS: RoadmapStep[] = [
  {
    id: 1,
    title: "기초 다지기",
    topics: "배열, 문자열, 구현",
    status: "done",
  },
  {
    id: 2,
    title: "자료구조의 이해",
    topics: "스택, 큐, 덱",
    status: "active",
    recommendation: "추천 문제: 오큰수",
  },
  {
    id: 3,
    title: "탐색과 정렬",
    topics: "DFS/BFS, 이분 탐색",
    status: "locked",
  },
  {
    id: 4,
    title: "심화 알고리즘",
    topics: "동적 계획법 DP, 그래프",
    status: "locked",
  },
]

function StatusIcon({ status }: { status: StepStatus }) {
  if (status === "done") {
    return <CheckCircle2 className="h-6 w-6 text-emerald-400" />
  }
  if (status === "active") {
    return <CircleDashed className="h-6 w-6 animate-spin text-violet-400" />
  }
  return <Lock className="h-6 w-6 text-zinc-500" />
}

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-black px-4 py-14 text-zinc-100">
      <div className="mx-auto w-full max-w-4xl">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300">
            <Sparkles className="h-4 w-4" />
            알고리즘 학습 로드맵
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            단계별로 성장하는 스킬 트리
          </h1>
          <p className="mt-3 text-sm text-zinc-400 md:text-base">
            기초부터 심화까지, 지금 위치를 확인하고 다음 목표를 정복해 보세요.
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-3 h-[calc(100%-2rem)] w-px bg-gradient-to-b from-violet-400/50 via-zinc-700 to-zinc-800" />

          <div className="space-y-6">
            {ROADMAP_STEPS.map((step) => {
              const isActive = step.status === "active"
              const isDone = step.status === "done"
              const isLocked = step.status === "locked"

              return (
                <div
                  key={step.id}
                  className={`group relative ml-2 rounded-2xl border p-5 pl-14 transition-all duration-300 ${
                    isDone
                      ? "border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-400/50 hover:bg-emerald-500/10"
                      : isActive
                        ? "border-violet-400/40 bg-violet-500/10 shadow-[0_0_0_1px_rgba(167,139,250,0.25)] hover:border-violet-300/70 hover:bg-violet-500/15"
                        : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900/80"
                  }`}
                >
                  <div
                    className={`absolute left-[-0.55rem] top-6 flex h-8 w-8 items-center justify-center rounded-full border ${
                      isDone
                        ? "border-emerald-400/60 bg-zinc-950"
                        : isActive
                          ? "border-violet-400/70 bg-zinc-950"
                          : "border-zinc-700 bg-zinc-950"
                    }`}
                  >
                    <StatusIcon status={step.status} />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-widest text-zinc-500">
                        Step {step.id}
                      </p>
                      <h2
                        className={`mt-1 text-xl font-semibold ${
                          isLocked ? "text-zinc-400" : "text-zinc-100"
                        }`}
                      >
                        {step.title}
                      </h2>
                      <p className="mt-2 text-sm text-zinc-400">{step.topics}</p>
                    </div>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                        isDone
                          ? "bg-emerald-500/15 text-emerald-300"
                          : isActive
                            ? "bg-violet-500/15 text-violet-300"
                            : "bg-zinc-700/40 text-zinc-400"
                      }`}
                    >
                      {isDone ? (
                        <>
                          <Target className="h-3.5 w-3.5" />
                          완료
                        </>
                      ) : isActive ? (
                        <>
                          <Swords className="h-3.5 w-3.5" />
                          진행 중
                        </>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" />
                          잠금
                        </>
                      )}
                    </span>
                  </div>

                  {step.recommendation ? (
                    <div className="mt-4 rounded-xl border border-violet-400/25 bg-violet-500/10 px-3 py-2 text-sm text-violet-200">
                      {step.recommendation}
                    </div>
                  ) : null}

                  {isActive ? (
                    <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-violet-300/20 transition-opacity group-hover:opacity-100" />
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
