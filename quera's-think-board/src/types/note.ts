export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface NoteInput {
  title: string;
  content: string;
}

export interface ApiNote {
  _id?: string;
  id?: string;
  title: string;
  content?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export function normalizeNote(raw: ApiNote): Note {
  return {
    id: raw.id ?? raw._id ?? "",
    title: raw.title ?? "",
    content: raw.content ?? raw.description ?? "",
    createdAt: raw.createdAt ?? new Date().toISOString(),
    updatedAt: raw.updatedAt ?? raw.createdAt ?? new Date().toISOString(),
  };
}

export type SortOption = "newest" | "oldest" | "title-asc" | "title-desc";
