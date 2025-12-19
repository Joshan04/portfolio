type ProjectCardProps = {
  title: string;
  description: string;
  tech: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
}: ProjectCardProps) {
  return (
    <div className="rounded-lg border p-6 space-y-3">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-700">{description}</p>
      <p className="text-sm text-gray-500">{tech}</p>
    </div>
  );
}
