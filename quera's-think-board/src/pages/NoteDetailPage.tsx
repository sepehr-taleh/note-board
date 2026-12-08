import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";
import { useDeleteNote, useNoteQuery } from "@/hooks/useNotes";
import { ErrorState } from "@/components/notes/ErrorState";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { getErrorMessage } from "@/lib/apiClient";
import { formatFullDate } from "@/utils/date";

export function NoteDetailPage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: note, isLoading, isError, error, refetch } = useNoteQuery(id);
  const deleteNote = useDeleteNote();
  const [confirmOpen, setConfirmOpen] = useState(false);

  function handleConfirmDelete() {
    deleteNote.mutate(id, {
      onSuccess: () => navigate("/"),
      onSettled: () => setConfirmOpen(false),
    });
  }

  if (isLoading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 w-24 rounded-full bg-paper-line" />
        <div className="mt-6 h-8 w-2/3 rounded-full bg-paper-line" />
        <div className="mt-4 space-y-2">
          <div className="h-3 w-full rounded-full bg-paper-line" />
          <div className="h-3 w-full rounded-full bg-paper-line" />
          <div className="h-3 w-1/2 rounded-full bg-paper-line" />
        </div>
      </div>
    );
  }

  if (isError || !note) {
    return (
      <ErrorState message={getErrorMessage(error)} onRetry={() => refetch()} />
    );
  }

  return (
    <div className="animate-fade-in">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to all notes
      </Link>

      <article className="rounded-2xl border border-paper-line bg-paper-card p-6 shadow-card sm:p-8 dark:bg-moss border-none">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <h1 className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl  dark:text-white">
            {note.title || "Untitled note"}
          </h1>
          <div className="flex shrink-0 gap-2">
            <Link
              to={`/notes/${note.id}/edit`}
              className="inline-flex items-center gap-1.5 rounded-full border border-paper-line px-3.5 py-2 text-sm font-medium text-ink transition hover:bg-paper"
            >
              <Pencil size={14} />
              Edit
            </Link>
            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-clay/30 px-3.5 py-2 text-sm font-medium text-clay transition hover:bg-clay-light dark:bg-clay dark:text-moss-dark"
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>

        <p className="mt-1 font-mono text-xs text-ink-faint dark:text-white">
          Last updated {formatFullDate(note.updatedAt)}
        </p>

        <p className="mt-6 whitespace-pre-line text-base leading-relaxed text-ink-soft dark:text-white">
          {note.content || "This note doesn't have a description yet."}
        </p>
      </article>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this note?"
        description={`"${note.title || "Untitled note"}" will be gone for good. This can't be undone.`}
        isLoading={deleteNote.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
