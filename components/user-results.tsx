"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ExternalLink, MapPin, Building } from "lucide-react"
import { Spinner } from "@/components/ui/spinner"

interface GitHubUser {
  id: number
  login: string
  avatar_url: string
  html_url: string
  name?: string
  company?: string
  location?: string
  bio?: string
  public_repos: number
  followers: number
  following: number
}

export function UserResults({ query }: { query: string }) {
  const [users, setUsers] = useState<GitHubUser[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!query) {
      setUsers([])
      return
    }

    const searchUsers = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch(`https://api.github.com/search/users?q=${encodeURIComponent(query)}&per_page=10`)
        if (!response.ok) throw new Error("Failed to fetch users")
        const data = await response.json()

        // Fetch detailed info for each user
        const detailedUsers = await Promise.all(
          data.items.slice(0, 6).map(async (user: { login: string }) => {
            const userResponse = await fetch(`https://api.github.com/users/${user.login}`)
            return userResponse.json()
          }),
        )

        setUsers(detailedUsers)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    searchUsers()
  }, [query])

  if (!query) {
    return <div className="text-center py-12 text-muted-foreground">Enter a search query to find GitHub users</div>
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

  if (users.length === 0) {
    return <div className="text-center py-12 text-muted-foreground">No users found for "{query}"</div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {users.map((user) => (
        <Card key={user.id} className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.avatar_url || "/placeholder.svg"} alt={user.login} />
              <AvatarFallback>{user.login[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-semibold text-lg truncate">{user.name || user.login}</h3>
                  <p className="text-sm text-muted-foreground truncate">@{user.login}</p>
                </div>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              {user.bio && <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{user.bio}</p>}

              <div className="flex flex-wrap gap-3 mt-3 text-sm text-muted-foreground">
                {user.company && (
                  <div className="flex items-center gap-1">
                    <Building className="h-3 w-3" />
                    <span className="truncate">{user.company}</span>
                  </div>
                )}
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    <span className="truncate">{user.location}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-4 mt-3 text-sm">
                <div>
                  <span className="font-semibold text-foreground">{user.public_repos}</span>
                  <span className="text-muted-foreground ml-1">repos</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">{user.followers}</span>
                  <span className="text-muted-foreground ml-1">followers</span>
                </div>
                <div>
                  <span className="font-semibold text-foreground">{user.following}</span>
                  <span className="text-muted-foreground ml-1">following</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
