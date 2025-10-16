"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-6 text-center bg-gray-100 dark:bg-gray-800 mt-10">
      <p>{t("footer")}</p>
    </footer>
  );
}
