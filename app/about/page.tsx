import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn more about Isimbi Emelyne — her background, her learning journey into web development, and the goals driving her forward.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
        About Me
      </h1>
      <p className="mt-4 text-slate-600">
        Hi, I&apos;m <strong className="text-primary">Isimbi Emelyne</strong>.
        I&apos;m passionate about technology and I&apos;m currently learning
        how to design and build modern web applications.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-primary">
          My Learning Journey
        </h2>
        <p className="mt-3 text-slate-600">
          I started by learning the basics of HTML, CSS, and JavaScript.
          From there, I moved on to React to understand how modern user
          interfaces are built, and I&apos;m now learning TypeScript and
          Next.js so I can build faster, better-structured, and more
          professional applications — like this website.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-primary">My Goals</h2>
        <ul className="mt-3 list-inside list-disc space-y-2 text-slate-600">
          <li>Master TypeScript and the Next.js App Router.</li>
          <li>Build and deploy several full-stack projects.</li>
          <li>Contribute to open-source projects.</li>
          <li>Become a confident, professional software developer.</li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-primary">
          Why I Built This Site
        </h2>
        <p className="mt-3 text-slate-600">
          This website is itself part of my learning journey — a practical
          assignment to help me understand pages, layouts, nested layouts,
          global styling, and basic SEO in the Next.js App Router.
        </p>
      </section>
    </div>
  );
}
