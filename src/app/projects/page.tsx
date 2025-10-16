"use client";
import { useLanguage } from "@/context/LanguageContext";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsPage() {
  const { t } = useLanguage();

  const projects = [
    {
      title: "E-Commerce Web",
      description: "Website toko online dengan integrasi Midtrans.",
      image: "/images/ecommerce.jpg",
      link: "#",
    },
    {
      title: "Sistem Absensi",
      description: "Aplikasi absensi berbasis GPS dan barcode.",
      image: "/images/absensi.jpg",
      link: "#",
    },
  ];

  return (
    <section id="projects" className="space-y-10">
      <h1 className="text-4xl font-bold text-center">{t("projectTitle")}</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
