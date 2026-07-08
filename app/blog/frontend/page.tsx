import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frontend Blog",
  description:
    "Isimbi Emelyne's notes on learning frontend development with React, Next.js, and Tailwind CSS.",
};

export default function FrontendBlogPage() {
  return (
    <article className="prose-slate max-w-none">
      <h1 className="text-2xl font-bold text-foreground">
        Frontend Development
      </h1>
      <p className="mt-4 text-slate-600">
        Frontend development is where I started my coding journey. I began
        with HTML and CSS to understand structure and styling, then moved on
        to JavaScript to make pages interactive.
      </p>
      <p className="mt-4 text-slate-600">
        Right now, I&apos;m focused on React and Next.js — learning how
        components, props, and state work together, and how the App Router
        uses folders and files to create pages and layouts automatically.
        Tailwind CSS has also made styling much faster and more consistent.
      </p>
      <h2 className="mt-8 text-lg font-semibold text-primary">
        Key takeaways so far
      </h2>
      <ul className="mt-3 list-inside list-disc space-y-2 text-slate-600">
        <li>Components make UIs reusable and easier to maintain.</li>
        <li>The App Router uses folders to define routes automatically.</li>
        <li>Layouts let you share UI across multiple pages.</li>
        <li>Utility-first CSS (Tailwind) speeds up styling a lot.</li>
      </ul>
    </article>
  );
}
