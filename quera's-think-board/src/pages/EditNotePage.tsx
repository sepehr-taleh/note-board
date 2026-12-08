import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { NoteForm } from "@/components/notes/NoteForm";
import { useNoteQuery, useUpdateNote } from "@/hooks/useNotes";
import { ErrorState } from "@/components/notes/ErrorState";
import { getErrorMessage } from "@/lib/apiClient";
import { NoteInput } from "@/types/note";

export function EditNotePage() {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const { data: note, isLoading, isError, error, refetch } = useNoteQuery(id);
  const updateNote = useUpdateNote(id);

  function handleSubmit(input: NoteInput) {
    updateNote.mutate(input, {
      onSuccess: () => navigate(`/notes/${id}`),
    });
  }

  return (
    <div className="animate-fade-in mx-auto max-w-2xl">
      <Link
        to={`/notes/${id}`}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition hover:text-ink"
      >
        <ArrowLeft size={16} />
        Back to note
      </Link>

      <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl dark:text-white">
        Edit note
      </h1>

      <div className="mt-6 rounded-2xl border border-paper-line bg-paper-card p-6 shadow-card sm:p-8 dark:bg-moss  dark:border-moss-dark">
        {isLoading && (
          <div className="animate-pulse space-y-4">
            <div className="h-10 w-full rounded-xl bg-paper" />
            <div className="h-40 w-full rounded-xl bg-paper" />
          </div>
        )}

        {isError && !isLoading && (
          <ErrorState
            message={getErrorMessage(error)}
            onRetry={() => refetch()}
          />
        )}

        {note && !isLoading && !isError && (
          <NoteForm
            initialValues={{ title: note.title, content: note.content }}
            submitLabel="Save changes"
            isSubmitting={updateNote.isPending}
            onSubmit={handleSubmit}
            onCancel={() => navigate(`/notes/${id}`)}
          />
        )}
      </div>
    </div>
  );
}
