import { Route, Routes } from "react-router-dom";
import { HomePage } from "@/pages/HomePage";
import { NoteDetailPage } from "@/pages/NoteDetailPage";
import { CreateNotePage } from "@/pages/CreateNotePage";
import { EditNotePage } from "@/pages/EditNotePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/notes/new" element={<CreateNotePage />} />
      <Route path="/notes/:id" element={<NoteDetailPage />} />
      <Route path="/notes/:id/edit" element={<EditNotePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
