export type FeedbackMessageType =
  | "analysis"
  | "warning"
  | "hint"
  | "encouragement"

export interface SkillDatum {
  skill: string
  value: number
  fullMark?: number
}

export interface FeedbackMessage {
  type: FeedbackMessageType
  content: string
  highlight?: boolean
}

export interface CodeIssue {
  startLine: number
  endLine: number
  message: string
  snippetLines?: string[]
}

export interface AnalyzeFeedback {
  messages: FeedbackMessage[]
  codeIssue?: CodeIssue | null
}

export interface AnalyzeResponse {
  schemaVersion: string
  skills: SkillDatum[]
  feedback: AnalyzeFeedback
}
