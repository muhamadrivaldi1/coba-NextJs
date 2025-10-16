"use client";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (storedTheme === "dark" || (!storedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setDarkMode(false);
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.classList.toggle("dark", newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  return (
    <nav className="flex justify-between items-center py-5 px-6 md:px-20 bg-gray-100 dark:bg-gray-800 shadow">
      <h1 className="font-bold text-xl text-blue-600 dark:text-blue-400">
        MyPortfolio
      </h1>
      <div className="flex gap-6 items-center">
        <a href="/" className="hover:text-blue-500">{t("home")}</a>
        <a href="/about" className="hover:text-blue-500">{t("about")}</a>
        <a href="/projects" className="hover:text-blue-500">{t("projects")}</a>
        <a href="/contact" className="hover:text-blue-500">{t("contact")}</a>

        {/* Toggle Bahasa */}
        <button
          onClick={toggleLanguage}
          className="px-2 py-1 rounded bg-gray-200 dark:bg-gray-700"
        >
          {language === "id" ? "🇮🇩" : "🇬🇧"}
        </button>

        {/* Toggle Mode */}
        <button
          onClick={toggleDarkMode}
          className="p-2 rounded-md bg-gray-200 dark:bg-gray-700"
        >
          {darkMode ? "🌙" : "☀️"}
        </button>
      </div>
    </nav>
  );
}
