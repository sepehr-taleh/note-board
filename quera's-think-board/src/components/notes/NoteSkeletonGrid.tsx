function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-paper-line bg-paper-card p-5 shadow-card">
      <div className="h-5 w-3/4 rounded-full bg-paper" />
      <div className="mt-3 space-y-2">
        <div className="h-3 w-full rounded-full bg-paper" />
        <div className="h-3 w-full rounded-full bg-paper" />
        <div className="h-3 w-2/3 rounded-full bg-paper" />
      </div>
      <div className="mt-5 h-3 w-16 rounded-full bg-paper" />
    </div>
  );
}

export function NoteSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      role="status"
      aria-label="Loading notes"
    >
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}
