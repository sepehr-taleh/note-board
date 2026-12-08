import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full sm:max-w-xs">
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search notes…"
        aria-label="Search notes"
        className="w-full rounded-full border border-paper-line bg-paper-card py-2.5 pl-10 pr-9 text-sm text-ink placeholder:text-ink-faint outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:bg-moss-dark border-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-faint transition hover:text-ink"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}
