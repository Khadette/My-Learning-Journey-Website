import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Backend Blog",
  description:
    "Isimbi Emelyne's notes on learning backend development, APIs, and databases.",
};

export default function BackendBlogPage() {
  return (
    <article className="prose-slate max-w-none">
      <h1 className="text-2xl font-bold text-foreground">
        Backend Development
      </h1>
      <p className="mt-4 text-slate-600">
        Backend development is about everything that happens behind the
        scenes: servers, databases, and the logic that powers an application.
        I&apos;m learning how to build APIs that a frontend like this one can
        talk to.
      </p>
      <p className="mt-4 text-slate-600">
        With Next.js, I&apos;ve discovered that the same project can hold
        both frontend pages and backend API routes, which makes it a great
        tool for learning full-stack development in one place.
      </p>
      <h2 className="mt-8 text-lg font-semibold text-primary">
        Key takeaways so far
      </h2>
      <ul className="mt-3 list-inside list-disc space-y-2 text-slate-600">
        <li>APIs let the frontend and backend communicate.</li>
        <li>Databases store and organize application data.</li>
        <li>Next.js can handle both pages and API routes.</li>
        <li>Good backend structure keeps apps secure and maintainable.</li>
      </ul>
    </article>
  );
}
