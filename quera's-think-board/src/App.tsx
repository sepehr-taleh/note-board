import { Toaster } from "react-hot-toast";
import { Navbar } from "@/components/layout/Navbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { AppRouter } from "@/router/AppRouter";

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink dark:bg-[#1C1C1C] dark:text-white">
      <Navbar />
      <PageContainer>
        <AppRouter />
      </PageContainer>

      <Toaster
        position="top-center"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#FFFDF8",
            color: "#26241F",
            border: "1px solid #E7DFCE",
            borderRadius: "9999px",
            padding: "8px 16px",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#3F6659", secondary: "#FFFDF8" } },
          error: { iconTheme: { primary: "#C1543A", secondary: "#FFFDF8" } },
        }}
      />
    </div>
  );
}
