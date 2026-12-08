import { FormEvent, useState } from "react";
import { Loader2, Save } from "lucide-react";
import { NoteInput } from "@/types/note";

interface NoteFormProps {
  initialValues?: NoteInput;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (input: NoteInput) => void;
  onCancel: () => void;
}

const MAX_TITLE = 120;
const MAX_CONTENT = 4000;

export function NoteForm({
  initialValues,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: NoteFormProps) {
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [content, setContent] = useState(initialValues?.content ?? "");
  const [touched, setTouched] = useState(false);

  const titleError =
    touched && !title.trim() ? "Give your note a title." : null;
  const isValid = title.trim().length > 0;

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setTouched(true);
    if (!isValid || isSubmitting) return;
    onSubmit({ title: title.trim(), content: content.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div>
        <label
          htmlFor="note-title"
          className="mb-1.5 block text-sm font-medium text-ink dark:text-white"
        >
          Title
        </label>
        <input
          id="note-title"
          type="text"
          value={title}
          maxLength={MAX_TITLE}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="What's this note about?"
          aria-invalid={Boolean(titleError)}
          aria-describedby={titleError ? "note-title-error" : undefined}
          className=" w-full rounded-xl border border-paper-line bg-paper-card px-4 py-2.5 font-display text-lg text-ink outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-[#444] dark:bg-[#292929] dark:text-white dark:placeholder:text-gray-500"
        />
        <div className="mt-1 flex items-center justify-between text-xs">
          <span id="note-title-error" className="text-clay">
            {titleError}
          </span>
          <span className="text-ink-faint">
            {title.length}/{MAX_TITLE}
          </span>
        </div>
      </div>

      <div>
        <label
          htmlFor="note-content"
          className="mb-1.5 block text-sm font-medium text-ink dark:text-white"
        >
          Description
        </label>
        <textarea
          id="note-content"
          value={content}
          maxLength={MAX_CONTENT}
          onChange={(e) => setContent(e.target.value)}
          rows={10}
          placeholder="Write what's on your mind…"
          className="resize-y w-full rounded-xl border border-paper-line bg-paper-card px-4 py-2.5 font-display text-lg text-ink outline-none transition focus:border-moss focus:ring-2 focus:ring-moss/20 dark:border-[#444] dark:bg-[#292929] dark:text-white dark:placeholder:text-gray-500"
        />
        <div className="mt-1 text-right text-xs text-ink-faint">
          {content.length}/{MAX_CONTENT}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full px-4 py-2.5 text-sm font-medium text-ink-soft transition hover:bg-paper"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-moss px-5 py-2.5 text-sm font-medium text-white transition hover:bg-moss-dark disabled:opacity-60 dark:bg-clay dark: dark:hover:bg-clay-dark"
        >
          {isSubmitting ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Save size={16} />
          )}
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
