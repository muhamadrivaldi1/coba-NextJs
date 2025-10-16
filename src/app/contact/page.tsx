"use client";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  return (
    <section className="text-center space-y-6">
      <h1 className="text-4xl font-bold">{t("contact")}</h1>
      <p className="text-gray-500 dark:text-gray-300">{t("contactText")}</p>
      <div className="flex justify-center gap-4">
        {/* <a href="https://linkedin.com/in/muhamad-rivaldi-330b79271" target="_blank" className="text-blue-500 hover:underline">
          LinkedIn
        </a>
        <a href="https://instagram.com/muhamadrivalldi_" target="_blank" className="text-pink-500 hover:underline">
          Instagram
        </a> */}
      </div>
    </section>
  );
}
