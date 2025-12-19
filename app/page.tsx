import Link from "next/link";

export const metadata = {
  title: "Home | Boluwatife",
  description: "Portfolio website of Boluwatife, a full-stack developer in training.",
};

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold">Boluwatife</h1>

        <p className="text-lg text-gray-600">
          Full-stack developer in training, building modern web apps with
          Next.js.
        </p>

        <Link
          href="/projects"
          className="inline-block rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
        >
          View My Projects
        </Link>
      </div>
    </main>
  );
}
