import type { AnalyzeResponse } from "@/lib/analyze-types"

const ANALYZE_URL = "/api/analyze"

export async function requestAnalyze(body: {
  problemNumber: string
  code: string
  language?: string
}): Promise<AnalyzeResponse> {
  const res = await fetch(ANALYZE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      problemNumber: body.problemNumber,
      code: body.code,
      language: body.language ?? "cpp",
    }),
  })

  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `HTTP ${res.status}`)
  }

  return res.json() as Promise<AnalyzeResponse>
}
