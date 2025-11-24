"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
}

export default function NotePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const [id, setId] = useState("")
  const [note, setNote] = useState<Note | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editContent, setEditContent] = useState("")

  useEffect(() => {
    params.then(({ id }) => setId(id))
  }, [params])

  useEffect(() => {
    if (!id) return

    const savedNotes = localStorage.getItem("notes")
    if (savedNotes) {
      try {
        const allNotes = JSON.parse(savedNotes)
        const foundNote = allNotes.find((n: Note) => n.id === id)
        if (foundNote) {
          setNote(foundNote)
          setEditTitle(foundNote.title)
          setEditContent(foundNote.content)
        }
      } catch (e) {
        console.error("Failed to load note:", e)
      }
    }
  }, [id])

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this note?")) {
      const savedNotes = localStorage.getItem("notes")
      if (savedNotes) {
        try {
          const allNotes = JSON.parse(savedNotes)
          const filtered = allNotes.filter((n: Note) => n.id !== id)
          localStorage.setItem("notes", JSON.stringify(filtered))
          router.push("/notes")
        } catch (e) {
          console.error("Failed to delete note:", e)
        }
      }
    }
  }

  const handleSave = () => {
    const savedNotes = localStorage.getItem("notes")
    if (savedNotes) {
      try {
        const allNotes = JSON.parse(savedNotes)
        const updated = allNotes.map((n: Note) =>
          n.id === id ? { ...n, title: editTitle, content: editContent, createdAt: new Date().toISOString() } : n,
        )
        localStorage.setItem("notes", JSON.stringify(updated))
        setNote({ ...note!, title: editTitle, content: editContent, createdAt: new Date().toISOString() })
        setIsEditing(false)
      } catch (e) {
        console.error("Failed to save note:", e)
      }
    }
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Loading note...</p>
          <Link href="/notes" className="text-primary hover:underline">
            Back to all notes
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-4">
            <Link
              href="/notes"
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <span>←</span>
              <span>Back to all notes</span>
            </Link>
            <div className="flex gap-2">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 text-primary px-3 py-2 rounded-lg transition-colors"
              >
                <span>✎</span>
                <span className="hidden sm:inline">{isEditing ? "Cancel" : "Edit"}</span>
              </button>
              <button
                onClick={handleDelete}
                className="flex items-center gap-2 bg-destructive/20 hover:bg-destructive/30 text-destructive px-3 py-2 rounded-lg transition-colors"
              >
                <span>🗑</span>
                <span className="hidden sm:inline">Delete</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-card border border-border rounded-lg p-6 md:p-8">
          {isEditing ? (
            <div className="space-y-4">
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="note-input w-full text-2xl font-bold"
              />
              <textarea
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                className="note-input w-full min-h-96 resize-none"
              />
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleSave}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="bg-muted hover:bg-muted/80 text-foreground px-4 py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{note.title}</h1>
              <p className="text-sm text-muted-foreground mb-6">
                Created on {new Date(note.createdAt).toLocaleString()}
              </p>
              <div className="prose prose-invert max-w-none">
                <p className="text-foreground whitespace-pre-wrap leading-relaxed">{note.content}</p>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
