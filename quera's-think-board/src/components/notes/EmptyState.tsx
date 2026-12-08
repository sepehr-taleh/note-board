import { Link } from "react-router-dom";
import { NotebookPen, SearchX } from "lucide-react";

interface EmptyStateProps {
  variant: "no-notes" | "no-results";
  searchTerm?: string;
  onClearSearch?: () => void;
}

export function EmptyState({
  variant,
  searchTerm,
  onClearSearch,
}: EmptyStateProps) {
  if (variant === "no-results") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-paper-line bg-paper-card/60 py-16 text-center https://chatgpt.com/c/6a72744b-9d14-83eb-8bb6-12e59b63285d#:~:text=dark%3Aborder%2D%5B%233D3D3D%5D%20dark%3Abg%2D%5B%23252525%5D">
        <SearchX className="text-ink-faint" size={32} aria-hidden="true" />
        <p className="font-display text-lg font-semibold text-ink">
          Nothing matches “{searchTerm}”
        </p>
        <p className="max-w-xs text-sm text-ink-soft">
          Try a different word, or clear the search to see every note again.
        </p>
        {onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-1 rounded-full bg-moss px-4 py-2 text-sm font-medium text-white transition hover:bg-moss-dark"
          >
            Clear search
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-paper-line bg-paper-card/60 py-20 text-center">
      <NotebookPen className="text-moss" size={36} aria-hidden="true" />
      <p className="font-display text-xl font-semibold text-ink">
        Your board is empty
      </p>
      <p className="max-w-xs text-sm text-ink-soft">
        Every idea starts as a note. Write your first one to see it pinned up
        here.
      </p>
      <Link
        to="/notes/new"
        className="mt-1 rounded-full bg-moss px-5 py-2.5 text-sm font-medium text-white transition hover:bg-moss-dark"
      >
        Create your first note
      </Link>
    </div>
  );
}
