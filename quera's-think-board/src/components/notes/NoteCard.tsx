import { Link } from "react-router-dom";
import { Pin, Trash2 } from "lucide-react";
import { Note } from "@/types/note";
import { formatRelativeDate } from "@/utils/date";

interface NoteCardProps {
  note: Note;
  rotation: number;
  onDeleteRequest: (note: Note) => void;
}

export function NoteCard({ note, rotation, onDeleteRequest }: NoteCardProps) {
  return (
    <div
      className="group relative rounded-2xl border border-paper-line bg-paper-card p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:rotate-0 hover:shadow-cardHover dark:bg-moss border-none"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      <Pin
        size={16}
        className="absolute -top-2 left-5 rotate-[-25deg] text-clay/70 drop-shadow-sm"
        aria-hidden="true"
      />

      <Link to={`/notes/${note.id}`} className="block focus:outline-none">
        <h3 className="font-display text-lg font-semibold leading-snug text-ink line-clamp-2 group-focus-visible:underline dark:text-white">
          {note.title || "Untitled note"}
        </h3>
        <p className="mt-2 line-clamp-4 whitespace-pre-line text-sm leading-relaxed text-ink-soft dark:text-clay">
          {note.content || "No description yet."}
        </p>
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-mono text-xs text-ink-faint">
          {formatRelativeDate(note.updatedAt)}
        </span>
        <button
          type="button"
          aria-label={`Delete "${note.title || "Untitled note"}"`}
          onClick={() => onDeleteRequest(note)}
          className="rounded-full p-2 text-ink-faint opacity-0 transition hover:bg-clay-light hover:text-clay focus-visible:opacity-100 group-hover:opacity-100"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
