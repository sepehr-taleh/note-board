import { apiClient } from "@/lib/apiClient";
import { ApiNote, Note, NoteInput, normalizeNote } from "@/types/note";

interface ApiResponse<T> {
  success: boolean;
  response: T;
}

export const notesApi = {
  async getAll(): Promise<Note[]> {
    const { data } = await apiClient.get<ApiResponse<ApiNote[]>>("/notes");

    return data.response.map(normalizeNote);
  },

  async getById(id: string): Promise<Note> {
    const { data } = await apiClient.get<ApiResponse<ApiNote>>(`/notes/${id}`);

    return normalizeNote(data.response);
  },

  async create(input: NoteInput): Promise<Note> {
    const { data } = await apiClient.post<ApiResponse<ApiNote>>(
      "/notes",
      input,
    );

    return normalizeNote(data.response);
  },

  async update(id: string, input: NoteInput): Promise<Note> {
    const { data } = await apiClient.put<ApiResponse<ApiNote>>(
      `/notes/${id}`,
      input,
    );

    return normalizeNote(data.response);
  },

  async remove(id: string): Promise<void> {
    await apiClient.delete(`/notes/${id}`);
  },
};
