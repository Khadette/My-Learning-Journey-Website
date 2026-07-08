import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Meet Isimbi Emelyne — welcome page introducing her, her passion for coding, and this learning journey website built with Next.js.",
};

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <section className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full bg-secondary/10 px-4 py-1 text-sm font-medium text-secondary-dark">
          Welcome to my corner of the internet
        </span>
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Hi, I&apos;m <span className="text-primary">Isimbi Emelyne</span> 👋
        </h1>
        <p className="max-w-2xl text-lg leading-8 text-slate-600">
          I&apos;m a student developer learning how to build modern web
          applications. This site documents my learning journey, the goals
          I&apos;m working towards, and the projects I build along the way —
          including this one, made with Next.js and Tailwind CSS.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Link
            href="/about"
            className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primary-dark"
          >
            About Me
          </Link>
          <Link
            href="/blog"
            className="rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Read My Blog
          </Link>
        </div>
      </section>

      <section className="mt-20 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-primary">📘 Learning</h2>
          <p className="mt-2 text-sm text-slate-600">
            Currently studying TypeScript, React, and Next.js to build fast,
            well-structured web applications.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-primary">🎯 Goal</h2>
          <p className="mt-2 text-sm text-slate-600">
            To become a confident full-stack developer capable of building
            complete, real-world products.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-primary">🚀 Progress</h2>
          <p className="mt-2 text-sm text-slate-600">
            Practicing by building small projects like this one — one
            assignment at a time.
          </p>
        </div>
      </section>
    </div>
  );
}
