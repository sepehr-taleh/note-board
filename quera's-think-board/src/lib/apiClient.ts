import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_BASE_URL ?? "https://thinkboard.codewithmmd.ir/api";

export const apiClient = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const serverMessage = (
      error.response?.data as { message?: string } | undefined
    )?.message;
    if (serverMessage) return serverMessage;
    if (error.response?.status === 404) return "Note not found.";
    if (error.code === "ECONNABORTED")
      return "The request timed out. Please try again.";
    if (!error.response)
      return "Network error — check your connection and try again.";
    return `Something went wrong (${error.response.status}).`;
  }
  if (error instanceof Error) return error.message;
  return "An unexpected error occurred.";
}
