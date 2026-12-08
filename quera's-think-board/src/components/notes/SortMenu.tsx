import { ArrowUpDown } from "lucide-react";
import { SortOption } from "@/types/note";

interface SortMenuProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "title-asc", label: "Title A → Z" },
  { value: "title-desc", label: "Title Z → A" },
];

export function SortMenu({ value, onChange }: SortMenuProps) {
  return (
    <div className="relative flex items-center gap-2">
      <ArrowUpDown
        size={15}
        className="pointer-events-none text-ink-faint"
        aria-hidden="true"
      />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as SortOption)}
        aria-label="Sort notes"
        className="cursor-pointer rounded-full border border-paper-line bg-paper-card py-2.5 pl-2 pr-8 text-sm  outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:bg-moss-dark border-none text-ink-soft "
      >
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
