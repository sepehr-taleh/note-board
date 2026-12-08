import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { NoteForm } from "@/components/notes/NoteForm";
import { useCreateNote } from "@/hooks/useNotes";
import { NoteInput } from "@/types/note";

export function CreateNotePage() {
  const navigate = useNavigate();
  const createNote = useCreateNote();

  function handleSubmit(input: NoteInput) {
    createNote.mutate(input, {
      onSuccess: (note) => navigate(`/notes/${note.id}`),
    });
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to all notes
      </Link>

      <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl dark:text-clay">
        New note
      </h1>
      <p className="mt-1 text-sm text-ink-soft dark:text-ink-soft">
        Write it down before the thought slips away.
      </p>

      <div className="mt-6 rounded-2xl border border-paper-line bg-paper-card p-6 shadow-card sm:p-8 dark:bg-moss-dark border-none">
        <NoteForm
          submitLabel="Create note"
          isSubmitting={createNote.isPending}
          onSubmit={handleSubmit}
          onCancel={() => navigate(-1)}
        />
      </div>
    </div>
  );
}
