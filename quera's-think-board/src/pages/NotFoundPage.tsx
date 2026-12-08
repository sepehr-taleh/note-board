import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-3 py-24 text-center">
      <Compass className="text-ink-faint" size={36} aria-hidden="true" />
      <h1 className="font-display text-2xl font-semibold text-ink  dark:text-white">
        Page not found
      </h1>
      <p className="max-w-xs text-sm text-ink-soft">
        This page wandered off the board. Let's get you back to your notes.
      </p>
      <Link
        to="/"
        className="mt-1 rounded-full bg-moss px-5 py-2.5 text-sm font-medium text-white transition hover:bg-moss-dark"
      >
        Back to home
      </Link>
    </div>
  );
}
