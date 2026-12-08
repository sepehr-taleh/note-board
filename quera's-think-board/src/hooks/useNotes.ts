import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { notesApi } from "@/api/notesApi";
import { getErrorMessage } from "@/lib/apiClient";
import { NoteInput } from "@/types/note";

export const notesKeys = {
  all: ["notes"] as const,
  detail: (id: string) => ["notes", id] as const,
};

/** Fetches the full note list. Powers the home page grid. */
export function useNotesQuery() {
  return useQuery({
    queryKey: notesKeys.all,
    queryFn: notesApi.getAll,
  });
}

/** Fetches a single note by id. Powers the detail and edit pages. */
export function useNoteQuery(id: string | undefined) {
  return useQuery({
    queryKey: notesKeys.detail(id ?? ""),
    queryFn: () => notesApi.getById(id as string),
    enabled: Boolean(id),
  });
}

export function useCreateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: NoteInput) => notesApi.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notesKeys.all });
      toast.success("Note created");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useUpdateNote(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: NoteInput) => notesApi.update(id, input),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.all });
      queryClient.setQueryData(notesKeys.detail(id), updated);
      toast.success("Note updated");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => notesApi.remove(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: notesKeys.all });
      queryClient.removeQueries({ queryKey: notesKeys.detail(id) });
      toast.success("Note deleted");
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });
}
