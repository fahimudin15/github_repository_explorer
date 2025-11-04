import { GitBranch } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2">
          <GitBranch className="h-6 w-6" />
          <span className="text-xl font-semibold">GitHub Explorer</span>
        </div>
      </div>
    </header>
  )
}
