import { SearchSection } from "@/components/search-section"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-balance">Explore GitHub</h1>
            <p className="text-lg text-muted-foreground text-balance">
              Search for users and repositories across the GitHub ecosystem
            </p>
          </div>
          <SearchSection />
        </div>
      </main>
    </div>
  )
}
