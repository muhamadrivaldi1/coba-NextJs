"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { t } = useLanguage();
  return (
    <section className="text-center space-y-6">
      <h1 className="text-4xl font-bold">{t("about")}</h1>
      <p className="text-lg text-gray-500 dark:text-gray-300">{t("aboutText")}</p>
    </section>
  );
}
