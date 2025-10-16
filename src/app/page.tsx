import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";

export default function HomePage() {
  return (
    <div className="space-y-20">
      <Hero />
      <section id="projects" className="space-y-10">
        <h2 className="text-3xl font-bold text-center">Proyek Saya</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <ProjectCard
            title="Sistem Absensi Web"
            description="Aplikasi absensi berbasis web dengan fitur GPS dan barcode."
            image="/project1.jpg"
            link="#"
          />
          <ProjectCard
            title="E-commerce Skincare"
            description="Website e-commerce untuk brand lokal dengan integrasi Midtrans."
            image="/project2.jpg"
            link="#"
          />
          <ProjectCard
            title="Aplikasi Portofolio"
            description="Portofolio interaktif dengan dark mode dan multi bahasa."
            image="/project3.jpg"
            link="#"
          />
        </div>
      </section>
    </div>
  );
}
