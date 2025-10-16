"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="text-center space-y-6">
      <h1 className="text-4xl md:text-6xl font-bold">{t("greeting")}</h1>
      <p className="text-lg md:text-xl text-gray-500 dark:text-gray-300">
        {t("job")}
      </p>
      <a
        href="#projects"
        className="inline-block px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
      >
        {t("seeProjects")}
      </a>
    </section>
  );
}
