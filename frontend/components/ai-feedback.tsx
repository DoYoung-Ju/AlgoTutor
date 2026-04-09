"use client"

import { Bot, AlertCircle, Lightbulb, ChevronRight, Loader2 } from "lucide-react"
import type { AnalyzeResponse, FeedbackMessageType } from "@/lib/analyze-types"
import { sliceLines } from "@/lib/code-lines"

function iconForMessageType(type: FeedbackMessageType) {
  switch (type) {
    case "warning":
      return AlertCircle
    case "hint":
      return Lightbulb
    default:
      return Bot
  }
}

export interface AIFeedbackProps {
  analysis: AnalyzeResponse | null
  code: string
  loading: boolean
  error: string | null
}

export function AIFeedback({ analysis, code, loading, error }: AIFeedbackProps) {
  const codeIssue = analysis?.feedback.codeIssue
  const messages = analysis?.feedback.messages ?? []

  const snippetLines =
    codeIssue != null
      ? (codeIssue.snippetLines?.length
          ? codeIssue.snippetLines
          : sliceLines(code, codeIssue.startLine, codeIssue.endLine))
      : []

  const statusLabel = loading
    ? "분석 중"
    : error
      ? "오류"
      : analysis
        ? "분석 완료"
        : "대기 중"

  const statusClass = loading
    ? "bg-chart-3/20 text-chart-3"
    : error
      ? "bg-destructive/20 text-destructive"
      : analysis
        ? "bg-success/20 text-success"
        : "bg-secondary text-muted-foreground"

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20">
            <Bot className="h-5 w-5 text-accent" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">AI 튜터 피드백</h2>
            <p className="text-xs text-muted-foreground">점진적 힌트를 제공해드려요</p>
          </div>
        </div>
        <div className={`flex items-center gap-1 rounded-full px-3 py-1 ${statusClass}`}>
          {loading ? (
            <Loader2 className="h-3 w-3 animate-spin" />
          ) : !error && analysis ? (
            <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          ) : null}
          <span className="text-xs">{statusLabel}</span>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </div>
      ) : null}

      {codeIssue ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-4 w-4" />
            <span className="text-xs font-medium">
              문제 발견: 라인 {codeIssue.startLine}-{codeIssue.endLine}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-foreground/80">{codeIssue.message}</p>
          <div className="mt-2 rounded bg-code-bg p-2 font-mono text-xs">
            {snippetLines.map((line, i) => {
              const lineNo = codeIssue.startLine + i
              return (
                <div key={`${lineNo}-${i}`} className="text-destructive/90">
                  <span className="text-muted-foreground">{lineNo}│ </span>
                  {line}
                </div>
              )
            })}
          </div>
        </div>
      ) : null}

      <div className="flex-1 space-y-3 overflow-auto">
        {!analysis && !loading && !error ? (
          <p className="rounded-lg bg-secondary/50 p-3 text-sm text-muted-foreground">
            왼쪽에서 코드를 입력한 뒤 &quot;AI 분석 요청&quot;을 눌러 주세요.
          </p>
        ) : null}
        {messages.map((message, index) => {
          const Icon = iconForMessageType(message.type)
          return (
            <div
              key={`${message.type}-${index}`}
              className={`flex gap-3 rounded-lg p-3 ${
                message.highlight
                  ? "border border-chart-3/30 bg-chart-3/10"
                  : "bg-secondary/50"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  message.type === "warning"
                    ? "bg-chart-3/20 text-chart-3"
                    : message.type === "hint"
                      ? "bg-primary/20 text-primary"
                      : "bg-accent/20 text-accent"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm leading-relaxed text-foreground/90">{message.content}</p>
              </div>
            </div>
          )
        })}
      </div>

      <button
        type="button"
        className="flex items-center justify-center gap-2 rounded-lg border border-border bg-secondary/50 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <span>다음 힌트 보기</span>
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  )
}
