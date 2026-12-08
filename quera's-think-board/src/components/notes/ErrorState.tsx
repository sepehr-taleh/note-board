import { RefreshCcw, WifiOff } from "lucide-react";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-clay/40 bg-clay-light/40 py-16 text-center">
      <WifiOff className="text-clay" size={32} aria-hidden="true" />
      <p className="font-display text-lg font-semibold text-ink">
        Couldn't load your notes
      </p>
      <p className="max-w-sm text-sm text-ink-soft">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-1 inline-flex items-center gap-2 rounded-full bg-clay px-4 py-2 text-sm font-medium text-white transition hover:bg-clay-dark"
      >
        <RefreshCcw size={15} aria-hidden="true" />
        Try again
      </button>
    </div>
  );
}
