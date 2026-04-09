"use client"

import { Search, Sparkles, Code2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { lineNumbersInRange } from "@/lib/code-lines"

export interface CodeEditorProps {
  problemNumber: string
  onProblemNumberChange: (value: string) => void
  code: string
  onCodeChange: (value: string) => void
  highlightStartLine: number | null
  highlightEndLine: number | null
  onAnalyze: () => void
  analyzeLoading: boolean
}

export function CodeEditor({
  problemNumber,
  onProblemNumberChange,
  code,
  onCodeChange,
  highlightStartLine,
  highlightEndLine,
  onAnalyze,
  analyzeLoading,
}: CodeEditorProps) {
  const problemLineSet =
    highlightStartLine != null &&
    highlightEndLine != null &&
    highlightStartLine <= highlightEndLine
      ? new Set(lineNumbersInRange(highlightStartLine, highlightEndLine))
      : new Set<number>()

  return (
    <div className="flex h-full min-h-0 flex-col gap-4">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
          <Code2 className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">코드 입력</h2>
          <p className="text-xs text-muted-foreground">백준 문제 번호와 코드를 입력하세요</p>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="문제 번호 입력 (예: 17298)"
          value={problemNumber}
          onChange={(e) => onProblemNumberChange(e.target.value)}
          className="h-10 bg-secondary pl-10 border-border text-foreground placeholder:text-muted-foreground focus:ring-primary"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">
          오큰수
        </span>
      </div>

      <div className="flex min-h-0 flex-1 max-h-[58vh] overflow-hidden rounded-lg border border-border bg-code-bg">
        <div className="flex h-8 items-center gap-2 border-b border-border bg-secondary/50 px-4">
          <div className="h-3 w-3 rounded-full bg-destructive/60" />
          <div className="h-3 w-3 rounded-full bg-chart-3/60" />
          <div className="h-3 w-3 rounded-full bg-success/60" />
          <span className="ml-2 text-xs text-muted-foreground">solution.cpp</span>
        </div>

        <textarea
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          spellCheck={false}
          className="h-full min-h-0 w-full resize-none overflow-y-auto bg-code-bg p-4 font-mono text-sm text-foreground/90 outline-none"
          placeholder="여기에 C++ 코드를 붙여넣거나 직접 입력하세요."
        />
      </div>

      {problemLineSet.size > 0 ? (
        <p className="text-xs text-destructive">
          문제 구간 하이라이트: 라인 {highlightStartLine}-{highlightEndLine}
        </p>
      ) : null}

      <Button
        type="button"
        className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium"
        onClick={onAnalyze}
        disabled={analyzeLoading}
      >
        {analyzeLoading ? (
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-5 w-5" />
        )}
        {analyzeLoading ? "AI가 코드를 분석하고 있습니다..." : "AI 분석 요청"}
      </Button>
    </div>
  )
}
