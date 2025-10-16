interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ProjectCard({ title, description, image, link }: ProjectCardProps) {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-t-lg" />
      <div className="p-5 space-y-2">
        <h3 className="font-semibold text-xl">{title}</h3>
        <p className="text-gray-500 dark:text-gray-300">{description}</p>
        <a href={link} className="text-blue-500 hover:underline">
          Lihat Detail →
        </a>
      </div>
    </div>
  );
}
