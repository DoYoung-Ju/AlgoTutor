"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Code2 } from "lucide-react"

const NAV_ITEMS = [
  { href: "/", label: "코드 에디터" },
  { href: "/roadmap", label: "학습 로드맵" },
  { href: "/problems", label: "문제 로비" },
  { href: "/statistics", label: "나의 통계" },
  { href: "/wiki", label: "문법 위키" },
]

function isActivePath(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/"
  }
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function GlobalHeader() {
  const pathname = usePathname()

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/80 bg-background/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[1800px] items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Code2 className="h-4 w-4 text-primary-foreground" />
          </span>
          <span className="text-base font-bold tracking-tight text-foreground">AlgoTutor</span>
        </Link>

        <nav className="flex items-center gap-5">
          {NAV_ITEMS.map((item) => {
            const active = isActivePath(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative pb-0.5 text-sm transition-colors ${
                  active
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
                {active ? (
                  <span className="absolute -bottom-[3px] left-0 h-[2px] w-full rounded-full bg-primary" />
                ) : null}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
