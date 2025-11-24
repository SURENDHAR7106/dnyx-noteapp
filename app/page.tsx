import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <div className="text-center space-y-6 px-4">
        <div className="space-y-2">
          <h1 className="gradient-text text-5xl md:text-6xl font-bold">NoteMind</h1>
          <p className="text-xl text-muted-foreground">Your intelligent notes companion</p>
        </div>

        <p className="text-muted-foreground max-w-md mx-auto">
          Create, organize, and find your thoughts in seconds. A modern notes app built for productivity.
        </p>

        <Link
          href="/notes"
          className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          Get Started →
        </Link>

        <div className="pt-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto text-sm">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="text-2xl mb-2">⚡</div>
            <h3 className="font-semibold mb-1">Lightning Fast</h3>
            <p className="text-muted-foreground">Real-time search through all your notes</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="text-2xl mb-2">💾</div>
            <h3 className="font-semibold mb-1">Auto-Save</h3>
            <p className="text-muted-foreground">Never lose your work with local storage</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="text-2xl mb-2">✨</div>
            <h3 className="font-semibold mb-1">Modern UI</h3>
            <p className="text-muted-foreground">Beautiful dark interface designed for you</p>
          </div>
        </div>
      </div>
    </div>
  )
}
