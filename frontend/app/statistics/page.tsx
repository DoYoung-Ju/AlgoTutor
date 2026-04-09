"use client"

import {
  Activity,
  BrainCircuit,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const radarData = [
  { subject: "구현력", score: 88, fullMark: 100 },
  { subject: "효율성", score: 84, fullMark: 100 },
  { subject: "자료구조", score: 95, fullMark: 100 },
  { subject: "수학", score: 81, fullMark: 100 },
  { subject: "논리력", score: 90, fullMark: 100 },
]

const weeklyActivity = [
  { day: "월", solved: 4 },
  { day: "화", solved: 6 },
  { day: "수", solved: 5 },
  { day: "목", solved: 7 },
  { day: "금", solved: 8 },
  { day: "토", solved: 3 },
  { day: "일", solved: 6 },
]

const scoreSummary = [
  { label: "평균 역량 점수", value: "87.6" },
  { label: "주간 해결 문제", value: "39" },
  { label: "최고 강점 영역", value: "자료구조" },
]

export default function StatisticsPage() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-gradient-to-b from-zinc-950 via-zinc-950 to-black px-6 py-8 text-zinc-100">
      <div className="mx-auto w-full max-w-7xl space-y-8">
        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-200">
                <Sparkles className="h-3.5 w-3.5" />
                상세 역량 리포트
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                김민수 님의 학습 분석 대시보드
              </h1>
              <p className="text-sm text-zinc-400 md:text-base">
                최근 성과를 종합해 강점과 개선 포인트를 시각적으로 확인해 보세요.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {scoreSummary.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-zinc-700/70 bg-zinc-900 px-4 py-3 text-center"
                >
                  <p className="text-xs text-zinc-500">{item.label}</p>
                  <p className="mt-1 text-lg font-semibold text-zinc-100">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm lg:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-emerald-500/20 p-2">
                <Trophy className="h-4 w-4 text-emerald-300" />
              </div>
              <h2 className="text-lg font-semibold">핵심 역량 레이더</h2>
            </div>
            <div className="h-[420px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                  <defs>
                    <linearGradient id="radarGlow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#34d399" stopOpacity={0.95} />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.95} />
                    </linearGradient>
                  </defs>
                  <PolarGrid stroke="rgba(161,161,170,0.35)" />
                  <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#d4d4d8", fontSize: 13 }}
                    tickLine={false}
                  />
                  <Tooltip
                    formatter={(value) => [`${value}점`, "역량 점수"]}
                    contentStyle={{
                      background: "rgba(9,9,11,0.95)",
                      border: "1px solid rgba(139,92,246,0.35)",
                      borderRadius: "12px",
                    }}
                  />
                  <Radar
                    name="역량"
                    dataKey="score"
                    stroke="url(#radarGlow)"
                    fill="url(#radarGlow)"
                    fillOpacity={0.28}
                    strokeWidth={3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </article>

          <article className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-lg bg-purple-500/20 p-2">
                <BrainCircuit className="h-4 w-4 text-purple-200" />
              </div>
              <h2 className="text-lg font-semibold">AI 튜터의 종합 분석</h2>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
              <p>
                김민수 님의 강점은 <span className="font-semibold text-emerald-300">자료구조</span>
                이며, 최근 7일간의 학습 흐름이 매우 좋습니다.
              </p>
              <p>
                특히 스택/큐 문제에서 빠른 문제 해석과 정확한 구현이 돋보였고,
                실전형 접근 속도도 꾸준히 상승하고 있어요.
              </p>
              <p>
                시간 복잡도 <span className="font-semibold text-purple-300">O(N)</span> 최적화에
                조금 더 신경 쓰면 완벽하겠습니다! 다음 주에는
                <span className="font-semibold text-zinc-100"> 이분 탐색 + DP 혼합 문제</span>에
                도전해 보세요.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3 text-xs text-emerald-200">
              <div className="mb-1 flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" />
                AI 코칭 포인트
              </div>
              1문제 풀이 후 3분 복기(핵심 로직 + 시간복잡도)를 습관화하면 점수가 빠르게 상승합니다.
            </div>
          </article>
        </section>

        <section className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center gap-2">
            <div className="rounded-lg bg-cyan-500/20 p-2">
              <Activity className="h-4 w-4 text-cyan-200" />
            </div>
            <h2 className="text-lg font-semibold">최근 7일 학습 기록</h2>
          </div>

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyActivity}>
                <defs>
                  <linearGradient id="barGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.95} />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity={0.75} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(161,161,170,0.18)" />
                <XAxis dataKey="day" stroke="#a1a1aa" tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  formatter={(value) => [`${value}문제`, "풀이 수"]}
                  contentStyle={{
                    background: "rgba(9,9,11,0.95)",
                    border: "1px solid rgba(34,211,238,0.35)",
                    borderRadius: "12px",
                  }}
                />
                <Bar dataKey="solved" fill="url(#barGlow)" radius={[8, 8, 2, 2]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  )
}
