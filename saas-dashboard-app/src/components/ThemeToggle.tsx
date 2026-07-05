"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    
    const currentTheme = document.documentElement.classList.contains("dark") || 
                         localStorage.getItem("theme") === "dark";
    setIsDark(currentTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (root.classList.contains("dark")) {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setIsDark(false);
    } else {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors w-full flex items-center gap-3 text-sm font-medium mt-auto cursor-pointer"
      type="button"
    >
      {isDark ? (
        <>
          <Sun className="h-5 w-5 text-yellow-500" />
          <span>Light Mode</span>
        </>
      ) : (
        <>
          <Moon className="h-5 w-5 text-indigo-600" />
          <span>Dark Mode</span>
        </>
      )}
    </button>
  );
}