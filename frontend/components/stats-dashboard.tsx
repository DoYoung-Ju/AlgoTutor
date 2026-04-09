"use client"

import { Trophy, Zap, TrendingUp } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import type { SkillDatum } from "@/lib/analyze-types"

const DEFAULT_SKILLS: SkillDatum[] = [
  { skill: "구현력", value: 0, fullMark: 100 },
  { skill: "효율성", value: 0, fullMark: 100 },
  { skill: "자료구조", value: 0, fullMark: 100 },
  { skill: "수학", value: 0, fullMark: 100 },
  { skill: "논리력", value: 0, fullMark: 100 },
]

const DASHBOARD_ORDER = ["구현력", "효율성", "자료구조", "수학", "논리력"] as const

function toDashboardSkills(input: SkillDatum[]): SkillDatum[] {
  if (input.length === 5) {
    const byName = new Map(input.map((item) => [item.skill, item.value]))
    const mapped = [
      byName.get("구현력") ?? byName.get("클린 코드") ?? input[0]?.value ?? 0,
      byName.get("효율성") ?? byName.get("시간 복잡도") ?? input[1]?.value ?? 0,
      byName.get("자료구조") ?? input[2]?.value ?? 0,
      byName.get("수학") ?? byName.get("공간 복잡도") ?? input[3]?.value ?? 0,
      byName.get("논리력") ?? input[4]?.value ?? 0,
    ]

    return DASHBOARD_ORDER.map((skill, i) => ({
      skill,
      value: Math.max(0, Math.min(100, Math.round(mapped[i]))),
      fullMark: 100,
    }))
  }

  return DEFAULT_SKILLS
}

const levelInfo = {
  current: 7,
  title: "알고리즘 탐험가",
  currentXP: 2450,
  requiredXP: 3000,
  streak: 12,
}

export interface StatsDashboardProps {
  skills: SkillDatum[]
}

export function StatsDashboard({ skills }: StatsDashboardProps) {
  const xpPercentage = (levelInfo.currentXP / levelInfo.requiredXP) * 100
  const chartData = toDashboardSkills(skills)

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-chart-3/20">
            <TrendingUp className="h-5 w-5 text-chart-3" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">역량 대시보드</h2>
            <p className="text-xs text-muted-foreground">나의 알고리즘 실력을 확인하세요</p>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-chart-4/20 px-3 py-1">
          <Zap className="h-3 w-3 text-chart-4" />
          <span className="text-xs text-chart-4">{levelInfo.streak}일 연속</span>
        </div>
      </div>

      <div className="flex-1 rounded-lg border border-border bg-secondary/30 p-4">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={chartData}>
            <PolarGrid stroke="oklch(0.3 0.01 270)" strokeWidth={1} />
            <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fill: "oklch(0.7 0 0)", fontSize: 11 }}
              tickLine={false}
            />
            <Tooltip
              formatter={(value) => [`${value}점`, "점수"]}
              contentStyle={{ borderRadius: 10, border: "1px solid oklch(0.25 0.01 270)" }}
            />
            <Radar
              name="능력치"
              dataKey="value"
              stroke="oklch(0.65 0.25 270)"
              fill="oklch(0.65 0.25 270)"
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <div className="rounded-lg border border-border bg-secondary/30 p-4">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-foreground">Lv.{levelInfo.current}</span>
                <span className="rounded bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
                  {levelInfo.title}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                다음 레벨까지 {levelInfo.requiredXP - levelInfo.currentXP} XP
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-foreground">{levelInfo.currentXP}</span>
            <span className="text-sm text-muted-foreground"> / {levelInfo.requiredXP}</span>
          </div>
        </div>

        <div className="space-y-2">
          <Progress value={xpPercentage} className="h-3 bg-secondary" />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>현재 경험치</span>
            <span>{Math.round(xpPercentage)}% 달성</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-bold text-chart-1">156</div>
          <div className="text-xs text-muted-foreground">해결한 문제</div>
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-bold text-chart-2">89%</div>
          <div className="text-xs text-muted-foreground">정답률</div>
        </div>
        <div className="rounded-lg border border-border bg-secondary/30 p-3 text-center">
          <div className="text-lg font-bold text-chart-3">Gold V</div>
          <div className="text-xs text-muted-foreground">백준 티어</div>
        </div>
      </div>
    </div>
  )
}
