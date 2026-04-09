# REST API 계약 (M2)

버전: **1.0**  
기준 UI: `frontend/components/stats-dashboard.tsx`, `frontend/components/ai-feedback.tsx`, `frontend/components/code-editor.tsx`

---

## 공통

| 항목 | 값 |
|------|-----|
| 분석 엔드포인트 | `POST /api/analyze` |
| 요청 `Content-Type` | `application/json` |
| 응답 `Content-Type` | `application/json; charset=utf-8` |
| 문자 인코딩 | UTF-8 (이모지·한글 피드백 허용) |

---

## `POST /api/analyze`

사용자가 제출한 문제 번호·소스 코드를 바탕으로 역량 점수·피드백·하이라이트 구간을 반환한다.

### Request body (`application/json`)

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `problemNumber` | `string` | 예 | 백준 등 문제 번호. UI 입력란과 동일 의미. |
| `code` | `string` | 예 | 분석할 전체 소스. 줄바꿈은 `\n` 기준. 에디터의 1-based 줄 번호와 일치해야 한다. |
| `language` | `string` | 아니오 | 예: `"cpp"`, `"python"`, `"java"`. 미지정 시 서버 기본값 또는 추론. |

#### 요청 예시

```json
{
  "problemNumber": "17298",
  "code": "#include <iostream>\nint main() { return 0; }\n",
  "language": "cpp"
}
```

---

### Response `200 OK` — 성공

최상위 객체 필드:

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `schemaVersion` | `string` | 예 | API 스키마 버전. 예: `"1.0"`. |
| `skills` | `array` | 예 | 레이더 차트용 **정확히 5개** 항목. 순서는 UI 표시 순서를 권장한다. |
| `feedback` | `object` | 예 | AI 피드백 텍스트·유형·코드 구간 하이라이트. |

#### `skills[]` — 레이더 차트 (0~100)

`frontend`의 `skillData`와 동일하게 매핑한다. 각 원소:

| 필드 | 타입 | 필수 | 제약 |
|------|------|------|------|
| `skill` | `string` | 예 | 축 라벨. 현재 UI 문자열과 동일 권장: `시간 복잡도`, `공간 복잡도`, `클린 코드`, `논리력`, `자료구조`. |
| `value` | `number` | 예 | **정수** 권장. **0 ≤ value ≤ 100**. |
| `fullMark` | `number` | 아니오 | 기본 `100`. Recharts `Radar`에서 스케일 기준으로 사용 가능. |

#### `feedback` — 피드백 패널 + 라인 하이라이트

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `messages` | `array` | 예 | 순서대로 채팅 목록에 렌더. |
| `codeIssue` | `object` | 예 | 붉은 강조 구간·문제 발견 카드. |

##### `feedback.messages[]`

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `type` | `string` | 예 | `"analysis"` \| `"warning"` \| `"hint"` \| `"encouragement"`. UI에서 아이콘·스타일 매핑에 사용. |
| `content` | `string` | 예 | 다정한 톤의 피드백 본문 (한 줄 또는 여러 문단 가능). |
| `highlight` | `boolean` | 아니오 | `true`이면 카드에 강조 테두리/배경 적용 (`ai-feedback`의 `warning` 스타일 참고). |

##### `feedback.codeIssue` — `startLine` / `endLine`

에디터와 동일하게 **1-based** 닫힌 구간 `[startLine, endLine]`으로 표현한다. `code-editor.tsx`의 `problemLines`는 이 구간의 모든 정수 줄 번호와 동일해야 한다.

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `startLine` | `integer` | 예 | 문제 구간 시작 줄 (≥ 1). |
| `endLine` | `integer` | 예 | 문제 구간 끝 줄. `endLine >= startLine`. |
| `message` | `string` | 예 | 문제 발견 카드 제목 옆·상단에 표시할 한 줄 요약. |

선택 필드 (미포함 시 프론트는 요청 `code`에서 해당 줄만 잘라 표시하면 됨):

| 필드 | 타입 | 필수 | 설명 |
|------|------|------|------|
| `snippetLines` | `string[]` | 아니오 | `startLine`부터 순서대로 각 줄의 텍스트. 미제공 시 클라이언트가 `code`를 분할해 동일 구간 렌더. |

#### 응답 예시 (`200`)

```json
{
  "schemaVersion": "1.0",
  "skills": [
    { "skill": "시간 복잡도", "value": 75, "fullMark": 100 },
    { "skill": "공간 복잡도", "value": 68, "fullMark": 100 },
    { "skill": "클린 코드", "value": 82, "fullMark": 100 },
    { "skill": "논리력", "value": 90, "fullMark": 100 },
    { "skill": "자료구조", "value": 60, "fullMark": 100 }
  ],
  "feedback": {
    "messages": [
      {
        "type": "analysis",
        "content": "코드를 분석해봤어요! 현재 이중 for문으로 모든 쌍을 비교하고 있네요."
      },
      {
        "type": "warning",
        "content": "지금 이중 루프 때문에 O(N²)이 걸려요! N이 크면 시간 초과가 날 수 있어요.",
        "highlight": true
      },
      {
        "type": "hint",
        "content": "💡 힌트: 스택(Stack)을 써볼까요? 오큰수류 문제는 스택으로 한 번 순회하는 패턴이 자주 나와요."
      },
      {
        "type": "encouragement",
        "content": "거의 다 왔어요! 차근차근 생각하면 분명 좋은 풀이가 나올 거예요. 화이팅! 🔥"
      }
    ],
    "codeIssue": {
      "startLine": 21,
      "endLine": 26,
      "message": "이 부분이 O(N²)의 원인이에요",
      "snippetLines": [
        "    for(int i = 0; i < n; i++) {",
        "        for(int j = i + 1; j < n; j++) {",
        "            if(arr[i] < arr[j]) {",
        "                result++;",
        "            }",
        "        }"
      ]
    }
  }
}
```

---

### 오류 응답

| HTTP | 의미 | 본문 제안 |
|------|------|-----------|
| `400` | JSON 파싱 실패, 필드 누락, `skills` 개수 ≠ 5, 점수 범위 위반, `startLine`/`endLine` 불일치 등 | 아래 `ErrorBody` |
| `413` | `code` 용량 초과 | `ErrorBody` |
| `429` | LLM/내부 할당량 초과 | `ErrorBody` |
| `500` | 서버·LLM 장애 | `ErrorBody` (내부 상세는 로그만) |

#### `ErrorBody` (공통 형식)

```json
{
  "error": "invalid_request",
  "message": "skills must contain exactly 5 items"
}
```

| 필드 | 타입 | 설명 |
|------|------|------|
| `error` | `string` | 기계가 읽기 쉬운 코드. 예: `invalid_request`, `payload_too_large`, `upstream_error`. |
| `message` | `string` | 사람이 읽기 쉬운 한글/영문 메시지. |

---

## 프론트엔드 매핑 노트

1. **레이더**: `skills` → `RadarChart`의 `data`; `dataKey="skill"`, `dataKey="value"`, `fullMark`는 필요 시 그리드 스케일에 사용.
2. **피드백 목록**: `feedback.messages` → `type`별 아이콘·`highlight` 스타일 적용.
3. **빨간 줄**: `feedback.codeIssue.startLine`~`endLine`으로 `problemLines` 생성 후 에디터 라인 배경/텍스트 색 적용.
4. **문제 발견 카드**: `codeIssue.message` + (선택) `snippetLines` 또는 클라이언트 `code` 슬라이스.

---

## 변경 이력

| 날짜 | 버전 | 내용 |
|------|------|------|
| 2026-04-07 | 1.0 | 초안 — UI 정적 데이터 기준 스키마 고정 |
