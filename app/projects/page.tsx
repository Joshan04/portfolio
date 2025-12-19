import ProjectCard from "@/components/ProjectCard";

type Project = {
  title: string;
  description: string;
  tech: string;
};

const projects: Project[] = [
  {
    title: "Portfolio Website",
    description: "My personal portfolio built with Next.js and Tailwind CSS.",
    tech: "Next.js, Tailwind CSS",
  },
  {
    title: "Todo App",
    description: "A simple todo application with add and delete functionality.",
    tech: "React, TypeScript",
  },
  {
    title: "Notes App",
    description: "An app for creating and managing notes.",
    tech: "Next.js, React",
  },
];

export const metadata = {
  title: "Projects | Boluwatife",
  description:
    "Projects built by Boluwatife using Next.js, React, and modern web tools.",
};


export default function Projects() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-4xl w-full space-y-8">
        <h1 className="text-3xl md:text-4xl font-bold">My Projects</h1>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              tech={project.tech}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
