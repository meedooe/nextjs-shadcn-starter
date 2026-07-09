import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { MobileNav } from "@/components/layout/mobile-nav"

export const NAV_ITEMS = [
  { title: "홈", href: "/" },
  { title: "기능", href: "/#features" },
  { title: "시작하기", href: "/#get-started" },
] as const

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Next Starter
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
            nativeButton={false}
            render={<a href="https://github.com" target="_blank" rel="noreferrer" />}
          >
            GitHub
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}
