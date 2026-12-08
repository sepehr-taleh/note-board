import { Note } from "@/types/note";
import { NoteCard } from "./NoteCard";

interface NoteGridProps {
  notes: Note[];
  onDeleteRequest: (note: Note) => void;
}

/** Deterministic -1.4°..1.4° tilt derived from the note id, so cards don't jitter on re-render. */
function tiltFor(id: string): number {
  let hash = 0;
  for (let i = 0; i < id.length; i++)
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  return (hash / 1000) * 2.8 - 1.4;
}

export function NoteGrid({ notes, onDeleteRequest }: NoteGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          rotation={tiltFor(note.id)}
          onDeleteRequest={onDeleteRequest}
        />
      ))}
    </div>
  );
}
