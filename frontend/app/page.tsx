"use client"

import { useCallback, useState } from "react"
import { CodeEditor } from "@/components/code-editor"
import { AIFeedback } from "@/components/ai-feedback"
import { StatsDashboard } from "@/components/stats-dashboard"
import { Sparkles } from "lucide-react"
import { requestAnalyze } from "@/lib/analyze-api"
import type { AnalyzeResponse, SkillDatum } from "@/lib/analyze-types"
import { INITIAL_SAMPLE_CODE } from "@/lib/default-code"
import { toast } from "@/hooks/use-toast"

const DEFAULT_SKILLS: SkillDatum[] = [
  { skill: "시간 복잡도", value: 0, fullMark: 100 },
  { skill: "공간 복잡도", value: 0, fullMark: 100 },
  { skill: "클린 코드", value: 0, fullMark: 100 },
  { skill: "논리력", value: 0, fullMark: 100 },
  { skill: "자료구조", value: 0, fullMark: 100 },
]

export default function Home() {
  const [problemNumber, setProblemNumber] = useState("17298")
  const [code, setCode] = useState(INITIAL_SAMPLE_CODE)
  const [analysis, setAnalysis] = useState<AnalyzeResponse | null>(null)
  const [analyzeLoading, setAnalyzeLoading] = useState(false)
  const [analyzeError, setAnalyzeError] = useState<string | null>(null)

  const handleAnalyze = useCallback(async () => {
    setAnalyzeLoading(true)
    setAnalyzeError(null)
    try {
      const data = await requestAnalyze({
        problemNumber,
        code,
        language: "cpp",
      })
      setAnalysis(data)
    } catch (e) {
      setAnalysis(null)
      const message = e instanceof Error ? e.message : "분석 요청에 실패했습니다."
      setAnalyzeError(message)
      toast({
        variant: "destructive",
        title: "분석 요청 실패",
        description: message,
      })
    } finally {
      setAnalyzeLoading(false)
    }
  }, [problemNumber, code])

  const skills: SkillDatum[] = analysis?.skills ?? DEFAULT_SKILLS

  const highlightStart = analysis?.feedback.codeIssue?.startLine ?? null
  const highlightEnd = analysis?.feedback.codeIssue?.endLine ?? null

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-background">
      <main className="flex-1 p-6">
        <div className="mx-auto grid h-[calc(100vh-8rem)] max-w-[1800px] grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-5">
            <CodeEditor
              problemNumber={problemNumber}
              onProblemNumberChange={setProblemNumber}
              code={code}
              onCodeChange={setCode}
              highlightStartLine={highlightStart}
              highlightEndLine={highlightEnd}
              onAnalyze={handleAnalyze}
              analyzeLoading={analyzeLoading}
            />
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex-1 rounded-xl border border-border bg-card p-5">
              <AIFeedback
                analysis={analysis}
                code={code}
                loading={analyzeLoading}
                error={analyzeError}
              />
            </div>

            <div className="flex-1 rounded-xl border border-border bg-card p-5">
              <StatsDashboard skills={skills} />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border bg-card/30 py-4">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-6">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            <span>AI 튜터가 당신의 알고리즘 실력 향상을 도와드립니다</span>
          </div>
          <div className="text-xs text-muted-foreground">Made with ❤️ for Algorithm Learners</div>
        </div>
      </footer>
    </div>
  )
}
