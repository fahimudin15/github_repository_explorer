"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Star, GitFork, Circle } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"

interface GitHubRepo {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  updated_at: string
  owner: {
    login: string
    avatar_url: string
  }
}

export function RepoResults({ query }: { query: string }) {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!query) {
      setRepos([])
      return
    }

    const searchRepos = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(
          `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&per_page=10`,
        )
        if (!response.ok) throw new Error("Failed to fetch repositories")
        const data = await response.json()
        setRepos(data.items.slice(0, 8))
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    searchRepos()
  }, [query])

  if (!query) {
    return (
      <div className="text-center py-12 text-muted-foreground">Enter a search query to find GitHub repositories</div>
    )
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  if (error) {
    return <div className="text-center py-12 text-destructive">Error: {error}</div>
  }

  if (repos.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">No repositories found for "{query}"</div>
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 30) return `${diffDays}d ago`
    if (diffDays < 365) return `${Math.floor(diffDays / 30)}mo ago`
    return `${Math.floor(diffDays / 365)}y ago`
  }

  return (
    <div className="grid gap-4">
      {repos.map((repo) => (
        <Card key={repo.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-lg hover:underline truncate"
                  >
                    {repo.full_name}
                  </a>
                  <Badge variant="secondary" className="text-xs">
                    Public
                  </Badge>
                </div>
                {repo.description && (
                  <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{repo.description}</p>
                )}
              </div>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground flex-wrap">
              {repo.language && (
                <div className="flex items-center gap-1.5">
                  <Circle className="h-3 w-3 fill-current" />
                  <span>{repo.language}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Star className="h-3.5 w-3.5" />
                <span>{repo.stargazers_count.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GitFork className="h-3.5 w-3.5" />
                <span>{repo.forks_count.toLocaleString()}</span>
              </div>
              <span>Updated {formatDate(repo.updated_at)}</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
