import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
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
    <button
      type="button"
      onClick={() => setIsDark((prev) => !prev)}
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
      aria-label="Toggle theme"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
