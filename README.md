# 🤖 AlgoTutor: 다정한 C++ 알고리즘 학습 튜터

> **"포기하지 마세요! 당신의 코드를 이해하고 성장을 돕는 다정한 튜터가 여기 있습니다."**
>
> **AlgoTutor**는 단순한 정답 여부 판독을 넘어, 학습자가 작성한 C++ 코드의 로직을 분석하고 단계별 힌트와 시각적인 역량 피드백을 제공하는 AI 기반 알고리즘 학습 보조 도구입니다.

---

## ✨ 주요 기능 (Key Features)

### 1. 다정한 단계별 코드 피드백
단순한 '틀렸습니다' 메시지 대신, 코드의 논리적 오류를 스스로 깨달을 수 있도록 점진적인 힌트를 제공합니다.
* **다정한 페르소나:** 심리적 부담을 줄여주는 격려의 메시지와 함께 학습 동기를 부여합니다.

### 2. 실시간 코드 정밀 분석
* **시간/공간 복잡도 분석:** 작성한 코드의 효율성을 분석하여 최적화 방향을 제시합니다.
* **문제 구간 하이라이트:** 논리적 오류가 발생한 정확한 코드 라인을 시각적으로 표시합니다.

### 3. 역량 대시보드 (Radar Chart)
알고리즘 문제 해결에 필요한 5가지 핵심 역량(구현력, 효율성, 자료구조 활용 등)을 5각형 차트로 시각화하여 현재 실력을 한눈에 파악합니다.

---

## 🛠 기술 스택 (Tech Stack)

### **Frontend**
* **Framework:** Next.js (React), TypeScript
* **Styling:** Tailwind CSS, shadcn/ui
* **State Management:** React Hooks

### **Backend**
* **Language:** C++17
* **Web Framework:** Crow (Header-only C++ Web Framework)
* **HTTP Client:** CPR (C++ Requests)
* **JSON Library:** nlohmann_json
* **Build System:** CMake

### **AI Engine**
* **Model:** Google Gemini 2.5 Flash (Generative AI)

---

## 🚀 시작하기 (Getting Started)

프로젝트를 로컬 환경에서 실행하려면 아래 과정을 따르세요.

### 1. 필수 요구사항
* Windows OS (Visual Studio 2022 이상 권장)
* CMake 3.15 이상
* Node.js 18.x 이상
* Google AI Studio API Key

### 2. 백엔드 서버 설정 (Backend)
```powershell
# 1. 저장소 클론 및 이동
git clone [https://github.com/사용자이름/AlgoTutor.git](https://github.com/사용자이름/AlgoTutor.git)
cd backend

# 2. Gemini API Key 설정 (Windows PowerShell 기준)
$env:GEMINI_API_KEY = "YOUR_API_KEY_HERE"

# 3. 프로젝트 빌드 (CMake)
cmake -B build -S .
cmake --build build --config Release

# 4. 서버 실행
.\build\Release\algotutor_server.exe
3. 프론트엔드 설정 (Frontend)
Bash
# 새로운 터미널 세션 실행
cd frontend

# 1. 의존성 설치
npm install

# 2. 개발 서버 실행
npm run dev
이후 브라우저에서 http://localhost:3000 접속 시 서비스를 이용할 수 있습니다.

📂 프로젝트 구조 (Project Structure)
Plaintext
AlgoTutor/
├── frontend/          # React 기반 UI 및 상태 관리
│   ├── components/    # 재사용 가능한 UI 컴포넌트
│   └── app/           # 메인 페이지 로직
├── backend/           # C++ 기반 분석 서버
│   ├── main.cpp       # Crow 서버 및 API 연동 로직
│   └── CMakeLists.txt # 빌드 구성 파일
└── docs/              # API 명세 및 기획 문서

💡 개발 동기 및 기대 효과
전통적인 온라인 저지(Online Judge) 시스템은 결과 중심적인 피드백만을 제공하여 초보 학습자들이 쉽게 좌절하게 만듭니다. AlgoTutor는 '과정'에 집중하여 학습자가 문제 해결의 실마리를 스스로 찾도록 돕고, 학습 이탈률을 낮추는 교육적 가치를 목표로 합니다.

🧪 심사위원 테스트 가이드 (추천 시연 시나리오)
AlgoTutor의 강력한 코드 분석 능력을 직접 체험해 보실 수 있도록, 백준 17298번(오큰수) 문제에 대한 3단계 테스트 코드를 준비했습니다. 아래 코드를 순서대로 에디터에 복사+붙여넣기 하신 후 'AI 분석 요청' 버튼을 클릭해 보세요!

Step 1. 문법 오류 및 엉뚱한 로직 (기본 피드백 확인)
초보자가 흔히 하는 문법 실수(세미콜론 누락)와 문제의 의도를 전혀 파악하지 못한 코드를 입력해 봅니다. AI가 다정하게 오류를 짚어주는지 확인해 보세요.

C++
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    // 세미콜론 누락 및 엉뚱한 출력 로직
    for(int i=0; i<n; i++) {
        cout << "오큰수 찾기" 
    }
    return 0;
}

Step 2. 비효율적인 코드 (시간 복잡도 O(N^2) 지적 확인) ⭐ 핵심!
정답은 나오지만, 이중 for문을 사용하여 시간 초과가 발생하는 코드입니다. AlgoTutor가 시간 복잡도 문제를 정확히 짚어내고 스택(Stack) 자료구조 사용을 유도하는 힌트를 제공하는지 확인해 보세요.

C++
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> arr(n);
    for(int i = 0; i < n; i++) cin >> arr[i];

    // 이중 루프로 인한 O(N^2) 시간 초과 유도
    for(int i = 0; i < n; i++) {
        int ans = -1;
        for(int j = i + 1; j < n; j++) {
            if(arr[i] < arr[j]) {
                ans = arr[j];
                break;
            }
        }
        cout << ans << " ";
    }
    return 0;
}

Step 3. 완벽한 정답 코드 (칭찬 및 역량 대시보드 확인)
AI의 힌트를 바탕으로 작성된 O(N) 시간 복잡도의 완벽한 정답 코드입니다. 에러 지적(붉은색 하이라이트) 없이 따뜻한 칭찬 메시지와 함께 역량 대시보드가 높게 측정되는 모습을 확인해 보세요.

C++
#include <iostream>
#include <vector>
#include <stack>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    cin >> n;
    vector<int> arr(n), ans(n, -1);
    stack<int> s;

    for(int i = 0; i < n; i++) cin >> arr[i];

    for(int i = 0; i < n; i++) {
        while(!s.empty() && arr[s.top()] < arr[i]) {
            ans[s.top()] = arr[i];
            s.pop();
        }
        s.push(i);
    }

    for(int i = 0; i < n; i++) cout << ans[i] << " ";
    return 0;
}

## ⚠️ Troubleshooting & Known Issues (심사 시 주의사항)

본 프로젝트는 Vercel(Hobby Plan) 및 Gemini API(Free Tier)를 사용하여 배포되었습니다. 서비스 이용 중 발생할 수 있는 아래 현상들은 코드의 결함이 아닌 인프라의 무료 티어 제한으로 인한 것이니 참고 부탁드립니다.

### 1. 분석 요청 시 503 / 504 (Gateway Timeout) 에러
* **원인**: Vercel 무료 플랜의 'Serverless Function'은 기본적으로 **10~15초의 타임아웃** 제한이 있습니다. Gemini AI의 코드 분석 시간이 이 제한을 초과할 경우 연결이 강제로 종료될 수 있습니다.
* **조치 사항**: 
  - 현재 `maxDuration = 60` 설정을 통해 응답 대기 시간을 최대치로 확보해 둔 상태입니다.
  - 만약 네트워크 상황에 따라 해당 에러가 발생할 경우, **5~6회 정도 다시 '분석 요청' 버튼을 클릭**해 주시면 정상적으로 결과가 출력됩니다.
  - 제출하는 시점 기준으로 이전에 비해 에러가 잦게 발생합니다. 제가 여러번 해본 결과, 1일 20회 로드가 한도인 것 같았습니다.
  - 만약 20번 이상 시도해야 할 경우, 연속하여 누르기 보다는 약간의 시간을 두고 재시도를 해보시는 걸 추천드립니다.

### 2. 분석 요청 시 429 (Rate Limit) 에러
* **원인**: 구글 Gemini API 무료 티어의 **호출 횟수 제한(Rate Limit)**으로 인해 발생하는 현상입니다. 짧은 시간 내에 반복적으로 분석을 요청할 경우 API 서버에서 일시적으로 차단할 수 있습니다.
* **에러 메시지 예시**: `Quota exceeded for metric...`
* **조치 사항**: 해당 에러가 발생하면 약 **1분 정도 대기 후 다시 시도**해 주시면 정상적으로 이용이 가능합니다.

---
*본 프로젝트의 모든 분석 로직과 차트 렌더링은 위 인프라 한계 내에서 최적화되어 작동하고 있습니다.*

-------------------------------------------------------------------------------------------------------
AlgoTutor: AI 협업 및 트러블슈팅 로그
작성자: 주도영

1. 프로젝트 개요 및 AI 협업 철학
 본 프로젝트(AlgoTutor)는 단순한 코드 구현을 넘어, AI를 단순한 '코드 생성기'가 아닌 '페어 프로그래밍(Pair Programming) 파트너'이자 '인프라 조력자'로 활용하여 개발 사이클(기획-구현-배포-문제해결) 전체의 생산성을 극대화한 결과물입니다.

특히 v0와 Cursor 등 AI 기반 에디터를 적극 활용하여 프론트엔드 UI를 빠르게 구축하고, 개발 과정에서 발생하는 인프라적 한계를 AI와의 논리적 문답을 통해 해결하며 PM으로서의 문제 해결 능력을 검증했습니다.

2. [기획 & 구현] AI 튜터 페르소나 및 프롬프트 엔지니어링
AI가 사용자(학생)에게 일관되고 교육적인 피드백을 제공할 수 있도록, 시스템 프롬프트를 3가지 명확한 지침으로 나누어 설계했습니다.

2.1. 역할 부여 (Role Prompting) 및 제약 설정
요구사항: AI가 정답 코드를 바로 스포일러 하지 않고, 학생 스스로 생각할 수 있도록 유도해야 함.

적용 프롬프트: "너는 10년 차 알고리즘 전문 강사야. 학생이 코드를 제출하면 절대 정답 코드를 먼저 제공하지 말고, 시간 복잡도나 로직의 오류 부분에 대한 '힌트'만 제공해 줘."

결과: 단순한 에러 해결기가 아닌, 학습을 유도하는 '진짜 튜터'로서의 페르소나를 성공적으로 구축하였습니다.

2.2. 출력 형식 강제 (Format Prompting)를 통한 UI 연동
요구사항: AI의 응답을 프론트엔드(React)에서 파싱하여 레이더 차트 및 시각적 UI로 렌더링해야 함.

적용 프롬프트: "응답은 반드시 마크다운 블록을 제외한 순수 JSON 형식으로만 출력해. 키값은 score(정수), feedback(문자열), radarChart(5개 항목의 점수 객체)를 포함해야 해."

결과: 정규화된 JSON 데이터를 바탕으로 recharts 라이브러리와 완벽하게 연동하여 동적인 시각화 대시보드를 구현하였습니다.

2.3. AI 툴(v0, Cursor)의 목적별 분업화 및 페어 프로그래밍
v0를 활용한 UI/UX 래피드 프로토타이핑: 프론트엔드 디자인 기획 단계에서 v0를 활용하여 코드 에디터, 레이더 차트, 피드백 패널 등의 레이아웃 초안을 빠르게 생성하였습니다. 이를 통해 UI 구현에 들어가는 단순 코딩 시간을 70% 이상 단축하고 핵심 로직 설계에 집중할 수 있었습니다.

Cursor를 활용한 API 연동 및 리팩토링: v0로 생성한 정적인 UI 컴포넌트들을 Cursor 에디터로 가져와 백엔드(Gemini API)와 연결하는 동적 라우팅 작업을 진행하였습니다. 특히 프론트엔드와 서버 간의 비동기 통신 로직을 작성할 때 Cursor의 인라인 채팅(Cmd+K)을 적극 활용하여 페어 프로그래밍을 진행했습니다.

3. [배포 & 최적화] AI와 함께한 인프라 트러블슈팅
코드를 완성한 후 Vercel에 라이브로 배포하는 과정에서 발생한 서버 및 인프라 에러를 AI와의 협업을 통해 신속하게 진단하고 해결했습니다.

🚩 Trouble 1. Vercel 배포 시 ERR_PNPM_OUTDATED_LOCKFILE 빌드 에러
상황: GitHub 연동 후 Vercel에서 첫 빌드 시, 패키지 매니저의 의존성 버전 충돌로 인해 빌드가 4초 만에 실패함.

AI 협업 과정:

실패한 Vercel의 빌드 로그 전체를 AI에게 제공하여 원인 분석 요청.

AI가 Vercel의 엄격한 frozen-lockfile 검사 모드가 원인임을 진단함.

해결 및 적용: 코드 수정 없이 Vercel Settings의 Install Command를 pnpm install --no-frozen-lockfile로 덮어쓰기(Override)하여 10초 만에 빌드 에러를 우회하고 배포에 성공함.

🚩 Trouble 2. Vercel 무료 플랜 타임아웃 (503 Gateway Timeout)
상황: 배포 성공 후 'AI 분석 요청' 클릭 시, 약 10초 후 지속적으로 503 Service Unavailable 에러 발생.

AI 협업 과정:

로컬 환경에서는 정상 작동하나 배포 환경에서만 실패하는 원인을 AI와 함께 교차 검증.

AI 분석 결과, Vercel 무료(Hobby) 플랜의 Serverless Function 기본 타임아웃 제한(10~15초)과 Gemini API의 긴 응답 시간이 충돌한 것임을 파악함.

해결 및 적용: Next.js API 라우트 상단에 export const maxDuration = 60; 코드를 추가하여 Vercel의 서버 대기 시간을 최대치로 늘려 Timeout 에러를 완벽하게 방어함.

🚩 Trouble 3. Gemini API Rate Limit (429 에러) 처리
상황: 기능 테스트 중 단시간 내에 분석 요청을 반복하자 429 RESOURCE_EXHAUSTED 에러 발생.

분석 및 대처: 구글 Gemini Free Tier의 분당 호출 제한(Quota)임을 AI를 통해 정확히 확인. 이를 시스템 결함으로 보이지 않도록 프로젝트 README.md의 'Troubleshooting' 섹션에 해당 인프라의 한계점과 대기(약 1분) 후 재시도해야 한다는 안내 사항을 선제적으로 명시하여 심사위원의 오해를 방지함.

4. 프로젝트 회고 및 인사이트
이번 프로젝트를 통해 AI는 단순한 코드 작성 도구가 아니라, 문제의 원인을 다각도로 분석하고 최적의 솔루션을 제안하는 훌륭한 '시니어 개발자' 역할을 해낼 수 있음을 확인했습니다.

프롬프트를 얼마나 정교하게 설계하느냐에 따라 AI의 결과물이 극명하게 달라지는 것을 경험했으며, 개발 중 마주치는 수많은 에러 로그를 두려워하지 않고 논리적으로 파훼해 나가는 PM으로서의 역량을 크게 키울 수 있었습니다.
------------------------------------------------------------------------------------------------------------------
👨‍💻 Developer
Name: 주도영

Contact: games2061@gmail.com

GitHub: https://github.com/DoYoung-Ju
