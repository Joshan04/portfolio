export default function ContactPage () {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-lg space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold">Contact Me</h1>

        <form className="space-y-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="name" className="font-medium">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="rounded border px-3 py-2"
              placeholder="Your name"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="rounded border px-3 py-2"
              placeholder="you@example.com"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="message" className="font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              className="rounded border px-3 py-2"
              placeholder="Your message..."
            />
          </div>

          <button
            type="submit"
            className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </main>
  );
}