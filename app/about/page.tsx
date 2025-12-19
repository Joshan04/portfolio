export const metadata = {
  title: "About | Boluwatife",
  description:
    "Learn more about Boluwatife and his journey into full-stack development.",
};

export default function About() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-3xl space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold">About Me</h1>

        <p className="text-lg text-gray-700">
          Hi, I’m Boluwatife. I’m a developer in training with a strong interest
          in building modern, scalable web applications.
        </p>

        <p className="text-lg text-gray-700">
          I’m currently learning full-stack development using technologies like
          Next.js, React, and Tailwind CSS. I enjoy breaking down problems and
          turning ideas into working products.
        </p>

        <p className="text-lg text-gray-700">
          My goal is to keep improving by building real projects and
          understanding how things work under the hood.
        </p>
      </div>
    </main>
  );
}
