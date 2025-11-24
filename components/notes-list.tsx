"use client"

interface Note {
  id: string
  title: string
  content: string
  createdAt: string
}

interface NotesListProps {
  notes: Note[]
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
}

export default function NotesList({ notes, onEdit, onDelete }: NotesListProps) {
  if (notes.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">📝 No notes yet. Create your first note!</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {notes.map((note) => (
        <div key={note.id} className="note-card">
          <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">{note.title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-3 mb-3">{note.content}</p>
          <div className="flex justify-between items-center pt-3 border-t border-border/50">
            <span className="text-xs text-muted-foreground">{new Date(note.createdAt).toLocaleDateString()}</span>
            <div className="flex gap-2">
              <button onClick={() => onEdit(note)} className="text-primary hover:text-primary/80 transition-colors">
                Edit
              </button>
              <button
                onClick={() => onDelete(note.id)}
                className="text-destructive hover:text-destructive/80 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
