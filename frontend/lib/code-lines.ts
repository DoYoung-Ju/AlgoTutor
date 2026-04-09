/** 1-based [startLine, endLine] 닫힌 구간의 줄 텍스트 */
export function sliceLines(code: string, startLine: number, endLine: number): string[] {
  const lines = code.split("\n")
  const out: string[] = []
  for (let n = startLine; n <= endLine; n++) {
    out.push(lines[n - 1] ?? "")
  }
  return out
}

export function lineNumbersInRange(startLine: number, endLine: number): number[] {
  const nums: number[] = []
  for (let n = startLine; n <= endLine; n++) {
    nums.push(n)
  }
  return nums
}
