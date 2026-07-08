import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Isimbi Emelyne — reach out via email or social media to talk about learning, projects, or collaboration.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
        Get In Touch
      </h1>
      <p className="mt-4 text-slate-600">
        Have a question, feedback, or just want to say hi? Feel free to reach
        out using any of the channels below.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <a
          href="mailto:isimbi.emelyne@example.com"
          className="rounded-2xl border border-slate-200 p-6 shadow-sm transition-colors hover:border-primary"
        >
          <h2 className="font-semibold text-primary">✉️ Email</h2>
          <p className="mt-2 text-sm text-slate-600">
            isimbi.emelyne@example.com
          </p>
        </a>
        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl border border-slate-200 p-6 shadow-sm transition-colors hover:border-primary"
        >
          <h2 className="font-semibold text-primary">💻 GitHub</h2>
          <p className="mt-2 text-sm text-slate-600">
            Check out my code and projects
          </p>
        </a>
      </div>

      <form className="mt-12 space-y-5" aria-label="Contact form">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-foreground"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-foreground"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-foreground"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Write your message..."
            className="mt-1 w-full rounded-lg border border-slate-300 px-4 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <button
          type="submit"
          className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
        >
          Send Message
        </button>
        <p className="text-xs text-slate-400">
          Note: This is a demo form for learning purposes and is not
          connected to a backend yet.
        </p>
      </form>
    </div>
  );
}
