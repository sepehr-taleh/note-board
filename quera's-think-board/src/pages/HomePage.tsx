import { useMemo, useState } from "react";
import { Note, SortOption } from "@/types/note";
import { useDeleteNote, useNotesQuery } from "@/hooks/useNotes";
import { useDebounce } from "@/hooks/useDebounce";
import { NoteGrid } from "@/components/notes/NoteGrid";
import { NoteSkeletonGrid } from "@/components/notes/NoteSkeletonGrid";
import { EmptyState } from "@/components/notes/EmptyState";
import { ErrorState } from "@/components/notes/ErrorState";
import { SearchBar } from "@/components/notes/SearchBar";
import { SortMenu } from "@/components/notes/SortMenu";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { getErrorMessage } from "@/lib/apiClient";

function sortNotes(notes: Note[], sort: SortOption): Note[] {
  const copy = [...notes];
  switch (sort) {
    case "oldest":
      return copy.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    case "title-asc":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    case "title-desc":
      return copy.sort((a, b) => b.title.localeCompare(a.title));
    case "newest":
    default:
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

export function HomePage() {
  const { data: notes, isLoading, isError, error, refetch } = useNotesQuery();
  const deleteNote = useDeleteNote();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("newest");
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);

  const debouncedSearch = useDebounce(search, 250);

  const visibleNotes = useMemo(() => {
    const list = notes ?? [];
    const filtered = debouncedSearch.trim()
      ? list.filter((note) => {
          const haystack = `${note.title} ${note.content}`.toLowerCase();
          return haystack.includes(debouncedSearch.trim().toLowerCase());
        })
      : list;
    return sortNotes(filtered, sort);
  }, [notes, debouncedSearch, sort]);

  function handleConfirmDelete() {
    if (!noteToDelete) return;
    deleteNote.mutate(noteToDelete.id, {
      onSettled: () => setNoteToDelete(null),
    });
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-800 sm:text-3xl dark:text-ink-soft">
            Your notes
          </h1>
          <p className="mt-0.5 text-sm text-ink-soft">
            {notes?.length
              ? `${notes.length} note${notes.length === 1 ? "" : "s"} pinned up`
              : "Capture what's on your mind"}
          </p>
        </div>

        {Boolean(notes?.length) && (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <SearchBar value={search} onChange={setSearch} />
            <SortMenu value={sort} onChange={setSort} />
          </div>
        )}
      </div>

      {isLoading && <NoteSkeletonGrid />}

      {isError && !isLoading && (
        <ErrorState
          message={getErrorMessage(error)}
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !isError && notes?.length === 0 && (
        <EmptyState variant="no-notes" />
      )}

      {!isLoading &&
        !isError &&
        notes &&
        notes.length > 0 &&
        visibleNotes.length === 0 && (
          <EmptyState
            variant="no-results"
            searchTerm={debouncedSearch}
            onClearSearch={() => setSearch("")}
          />
        )}

      {!isLoading && !isError && visibleNotes.length > 0 && (
        <NoteGrid notes={visibleNotes} onDeleteRequest={setNoteToDelete} />
      )}

      <ConfirmDialog
        open={Boolean(noteToDelete)}
        title="Delete this note?"
        description={`"${noteToDelete?.title || "Untitled note"}" will be gone for good. This can't be undone.`}
        isLoading={deleteNote.isPending}
        onConfirm={handleConfirmDelete}
        onCancel={() => setNoteToDelete(null)}
      />
    </div>
  );
}
