import { Link } from "react-router-dom";
import { NotebookText, Plus, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function Navbar() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <header className="sticky top-0 z-40 border-b border-paper-line bg-paper/90 backdrop-blur-sm dark:border-[#3D3D3D] dark:bg-[#1C1C1C]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss text-white">
            <NotebookText size={18} />
          </span>

          <span className="font-display text-xl font-semibold tracking-tight text-ink dark:text-white">
            Think Board
          </span>
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Dark / Light */}
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label="Toggle dark mode"
            className="
              flex h-10 w-10 items-center justify-center
              rounded-full
              border border-paper-line
              bg-paper-card
              text-ink
              transition-all duration-200
              hover:scale-105
              hover:bg-paper
              dark:border-[#3D3D3D]
              dark:bg-[#292929]
              dark:text-white
              dark:hover:bg-[#333333]
            "
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* New Note */}
          <Link
            to="/notes/new"
            className="inline-flex items-center gap-1.5 rounded-full bg-moss px-4 py-2 text-sm font-medium text-white shadow-card transition hover:bg-moss-dark hover:shadow-cardHover"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">New note</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
