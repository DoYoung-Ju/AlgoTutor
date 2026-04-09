import { NextResponse } from 'next/server';

export const maxDuration = 60;

// 1. C++의 unwrap_markdown_json 함수 이식 (마크다운 껍데기 안전하게 제거)
function unwrapMarkdownJson(text: string): string {
  let clean = text.trim();
  if (clean.startsWith('```')) {
    const firstNewline = clean.indexOf('\n');
    const lastFence = clean.lastIndexOf('```');
    if (firstNewline !== -1 && lastFence > firstNewline) {
      clean = clean.substring(firstNewline + 1, lastFence).trim();
    }
  }
  if (clean.startsWith('json\n')) {
    clean = clean.substring(5).trim();
  }
  return clean;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { code, problemNumber, language = "cpp" } = body;

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "missing_api_key", message: "GEMINI_API_KEY is not set" }, { status: 500 });
    }

    // 2. C++에 있던 정밀한 시스템 프롬프트 (조건 및 스키마 완벽 일치)
    const systemPrompt = `너는 포기하지 않게 돕는 다정한 C++ 알고리즘 튜터야.
반드시 JSON만 출력하고, 마크다운/설명문을 절대 추가하지 마.
반드시 아래 스키마를 따르기:
{
  "schemaVersion": "1.0",
  "skills": [
    {"skill":"시간 복잡도","value":0~100,"fullMark":100},
    {"skill":"공간 복잡도","value":0~100,"fullMark":100},
    {"skill":"클린 코드","value":0~100,"fullMark":100},
    {"skill":"논리력","value":0~100,"fullMark":100},
    {"skill":"자료구조","value":0~100,"fullMark":100}
  ],
  "feedback": {
    "messages": [
      {"type":"analysis|warning|hint|encouragement","content":"string","highlight":true|false}
    ],
    "codeIssue": {
      "startLine": integer,
      "endLine": integer,
      "message": "string",
      "snippetLines": ["string", "..."]
    }
  }
}
규칙:
- skills는 정확히 5개, value는 정수 0~100.
- codeIssue 줄 번호는 입력 code의 1-based 줄 번호를 사용.
- 사용자의 코드가 정답이거나 논리적인 오류가 없다면, 절대로 codeIssue 필드를 생성하지 말고 비워두거나 생략할 것.
- codeIssue는 오직 코드에 틀린 부분, 시간 초과 원인, 또는 수정이 필요한 명확한 오류가 있을 때만 사용할 것.
- 정답에 대한 칭찬이나 로직 설명은 반드시 messages 배열 안에만 담을 것.
- messages는 한국어로 다정하고 포기하지 않게 돕는 톤으로 작성.`;

    const userPrompt = `아래 코드를 분석해 JSON만 반환해.\nproblemNumber: ${problemNumber}\nlanguage: ${language}\ncode:\n${code}`;

    // 3. Gemini API 호출
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: { temperature: 0.2, response_mime_type: "application/json" }
      })
    });

    if (!response.ok) {
      const errData = await response.text();
      return NextResponse.json({ error: "upstream_error", message: errData }, { status: response.status });
    }

    const data = await response.json();
    const rawText = data.candidates[0].content.parts[0].text;
    
    // 4. 데이터 가공 및 보정 로직
    const cleanJsonStr = unwrapMarkdownJson(rawText);
    const result = JSON.parse(cleanJsonStr);

    if (Array.isArray(result.skills)) {
      result.skills.forEach((item: any) => {
        item.value = Math.max(0, Math.min(100, item.value || 0));
        item.fullMark = 100;
      });
    }

    // [수정됨] 윈도우(\r\n)와 맥(\n) 환경 모두 완벽하게 호환되도록 정규식 스플릿 적용
    if (result.feedback?.codeIssue && typeof result.feedback.codeIssue.startLine === 'number') {
      const lines = code.split(/\r?\n/);
      const startLine = Math.max(1, result.feedback.codeIssue.startLine);
      const endLine = Math.max(startLine, result.feedback.codeIssue.endLine || startLine);

      const snippetLines = [];
      for (let i = startLine; i <= endLine; i++) {
        if (i - 1 >= 0 && i - 1 < lines.length) {
          snippetLines.push(lines[i - 1]);
        } else {
          snippetLines.push("");
        }
      }
      
      result.feedback.codeIssue.startLine = startLine;
      result.feedback.codeIssue.endLine = endLine;
      result.feedback.codeIssue.snippetLines = snippetLines;
    }

    // 5. 최종 반환
    return NextResponse.json(result);

  } catch (error: any) {
    console.error("API 처리 중 오류 발생:", error);
    return NextResponse.json({ error: "internal_error", message: error.message }, { status: 500 });
  }
}
