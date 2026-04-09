"use client"

import { useMemo, useState } from "react"
import { BookOpenCheck, Clipboard, ClipboardCheck, Code2, Cpu, Terminal } from "lucide-react"
import { toast } from "@/hooks/use-toast"

type WikiCategoryId = "io" | "stl" | "algorithm"

interface WikiSection {
  title: string
  description: string
  code: string
}

interface WikiCategory {
  id: WikiCategoryId
  label: string
  icon: React.ComponentType<{ className?: string }>
  summary: string
  sections: WikiSection[]
}

const CATEGORIES: WikiCategory[] = [
  {
    id: "io",
    label: "입출력 최적화",
    icon: Terminal,
    summary: "빠른 입력/출력을 위한 기본 세팅",
    sections: [
      {
        title: "ios_base::sync_with_stdio(false), cin.tie(NULL)",
        description:
          "C 표준 입출력과 C++ 스트림의 동기화를 끄고(cin/cout 속도 향상), cin과 cout 묶음을 해제해 불필요한 flush를 줄입니다.",
        code: `#include <iostream>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(NULL);

    int n;
    cin >> n;
    cout << n << "\\n";
    return 0;
}`,
      },
    ],
  },
  {
    id: "stl",
    label: "자료구조 (STL)",
    icon: Cpu,
    summary: "vector, stack, queue 핵심 메소드",
    sections: [
      {
        title: "vector 선언 / 추가 / 삭제",
        description: "push_back, pop_back, erase, size 등 코테에서 자주 쓰는 벡터 조작 패턴입니다.",
        code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> v;
    v.push_back(10);
    v.push_back(20);
    v.push_back(30);

    v.pop_back();                 // 마지막 원소 삭제 (30)
    v.erase(v.begin());           // 첫 번째 원소 삭제 (10)

    cout << "size: " << v.size() << "\\n";
    cout << "first: " << v[0] << "\\n"; // 20
}`,
      },
      {
        title: "stack 기본 메소드",
        description: "LIFO 구조. push/pop/top/empty를 빠르게 익혀두면 스택 문제 풀이가 쉬워집니다.",
        code: `#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> st;
    st.push(5);
    st.push(8);

    cout << st.top() << "\\n"; // 8
    st.pop();

    cout << st.top() << "\\n"; // 5
    cout << (st.empty() ? "empty" : "not empty") << "\\n";
}`,
      },
      {
        title: "queue 기본 메소드",
        description: "FIFO 구조. BFS에서 front/pop/push 조합을 가장 많이 사용합니다.",
        code: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;
    q.push(1);
    q.push(2);
    q.push(3);

    cout << q.front() << "\\n"; // 1
    q.pop();
    cout << q.front() << "\\n"; // 2
    cout << q.back() << "\\n";  // 3
}`,
      },
    ],
  },
  {
    id: "algorithm",
    label: "알고리즘 (<algorithm>)",
    icon: Code2,
    summary: "sort, binary_search 필수 문법",
    sections: [
      {
        title: "sort 오름차순/내림차순 (커스텀 비교 포함)",
        description:
          "sort(begin, end)는 기본 오름차순. greater<int>() 또는 람다 비교 함수를 사용하면 내림차순/조건 정렬이 가능합니다.",
        code: `#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

int main() {
    vector<int> a = {4, 1, 7, 3};

    sort(a.begin(), a.end()); // 오름차순: 1 3 4 7
    sort(a.begin(), a.end(), greater<int>()); // 내림차순: 7 4 3 1

    vector<pair<int,int>> b = {{2, 10}, {1, 30}, {2, 5}};
    sort(b.begin(), b.end(), [](const auto& x, const auto& y) {
        if (x.first == y.first) return x.second < y.second;
        return x.first < y.first;
    });
}`,
      },
      {
        title: "binary_search 사용법",
        description:
          "이진 탐색은 반드시 정렬된 상태에서 사용해야 합니다. 존재 여부만 확인할 때 매우 유용합니다.",
        code: `#include <iostream>
#include <algorithm>
#include <vector>
using namespace std;

int main() {
    vector<int> arr = {7, 2, 9, 1, 5};
    sort(arr.begin(), arr.end()); // 1 2 5 7 9

    bool hasFive = binary_search(arr.begin(), arr.end(), 5);  // true
    bool hasSix  = binary_search(arr.begin(), arr.end(), 6);  // false

    cout << hasFive << " " << hasSix << "\\n";
}`,
      },
    ],
  },
]

export default function WikiPage() {
  const [activeCategoryId, setActiveCategoryId] = useState<WikiCategoryId>("io")
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const activeCategory = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategoryId) ?? CATEGORIES[0],
    [activeCategoryId],
  )

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedKey(key)
      toast({
        title: "코드 복사 완료",
        description: "클립보드에 코드 스니펫을 복사했습니다.",
      })
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 1200)
    } catch {
      toast({
        variant: "destructive",
        title: "복사 실패",
        description: "클립보드 접근에 실패했습니다.",
      })
    }
  }

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-gradient-to-b from-zinc-950 via-zinc-950 to-black px-6 py-8 text-zinc-100">
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-200">
            <BookOpenCheck className="h-3.5 w-3.5" />
            C++ 핵심 개념 위키
          </div>
          <h1 className="text-3xl font-bold tracking-tight">코딩 테스트 준비용 C++ 치트시트</h1>
          <p className="mt-2 text-sm text-zinc-400">
            자주 쓰는 문법을 카테고리별로 빠르게 복습하고, 예제 코드를 즉시 복사해 연습해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-3 backdrop-blur-sm">
            <div className="space-y-2">
              {CATEGORIES.map((category) => {
                const Icon = category.icon
                const active = activeCategoryId === category.id
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategoryId(category.id)}
                    className={`w-full rounded-xl border p-3 text-left transition-all ${
                      active
                        ? "border-violet-400/50 bg-violet-500/15"
                        : "border-zinc-800 bg-zinc-900/70 hover:border-zinc-700 hover:bg-zinc-800/70"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`h-4 w-4 ${active ? "text-violet-200" : "text-zinc-400"}`} />
                      <p className={`text-sm font-medium ${active ? "text-violet-100" : "text-zinc-100"}`}>
                        {category.label}
                      </p>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{category.summary}</p>
                  </button>
                )
              })}
            </div>
          </aside>

          <section className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 backdrop-blur-sm">
            <div>
              <h2 className="text-xl font-semibold">{activeCategory.label}</h2>
              <p className="mt-1 text-sm text-zinc-400">{activeCategory.summary}</p>
            </div>

            {activeCategory.sections.map((section, index) => {
              const key = `${activeCategory.id}-${index}`
              const copied = copiedKey === key
              return (
                <article key={key} className="rounded-xl border border-zinc-800 bg-zinc-950/80 p-4">
                  <h3 className="text-base font-semibold text-zinc-100">{section.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">{section.description}</p>

                  <div className="relative mt-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(key, section.code)}
                      className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-md border border-zinc-700 bg-zinc-900/80 px-2 py-1 text-xs text-zinc-300 transition-colors hover:border-zinc-500 hover:text-zinc-100"
                    >
                      {copied ? <ClipboardCheck className="h-3.5 w-3.5" /> : <Clipboard className="h-3.5 w-3.5" />}
                      복사하기
                    </button>
                    <pre className="overflow-x-auto rounded-lg border border-zinc-800 bg-black/70 p-4 pr-24 text-xs text-emerald-300">
                      <code>{section.code}</code>
                    </pre>
                  </div>
                </article>
              )
            })}
          </section>
        </div>
      </div>
    </div>
  )
}
