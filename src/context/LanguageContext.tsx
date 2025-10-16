"use client";

import React, { createContext, useContext, useState } from "react";

type TranslationKeys = keyof typeof translations["id"];
type Language = "id" | "en";

const translations = {
  id: {
    greeting: "Halo, Saya Muhamad Rivaldi 👋",
    job: "Seorang Web Developer yang berfokus pada teknologi modern.",
    seeProjects: "Lihat Proyek Saya",
    home: "Beranda",
    about: "Tentang Saya",
    projects: "Proyek",
    contact: "Kontak",
    footer: "© 2025 Muhamad Rivaldi. Semua hak dilindungi.",
    aboutText:
      "Saya seorang pengembang web dengan passion di bidang frontend development, terutama dengan Next.js dan Flutter.",
    projectTitle: "Proyek Terbaru",
    contactText: "Hubungi saya melalui media sosial di bawah ini!",
  },
  en: {
    greeting: "Hello, I'm Muhamad Rivaldi 👋",
    job: "A Web Developer focused on modern technologies.",
    seeProjects: "See My Projects",
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
    footer: "© 2025 Muhamad Rivaldi. All rights reserved.",
    aboutText:
      "I'm a web developer passionate about frontend development, especially with Next.js and Flutter.",
    projectTitle: "Latest Projects",
    contactText: "Reach me through the social media below!",
  },
};

interface LanguageContextProps {
  language: Language;
  toggleLanguage: () => void;
  t: (key: TranslationKeys) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(
  undefined
);

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>("id");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "id" ? "en" : "id"));
  };

  const t = (key: TranslationKeys) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
