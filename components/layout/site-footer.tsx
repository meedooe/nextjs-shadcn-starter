export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} Next Starter. All rights reserved.</p>
        <p>Next.js · TypeScript · Tailwind CSS · shadcn/ui</p>
      </div>
    </footer>
  )
}
