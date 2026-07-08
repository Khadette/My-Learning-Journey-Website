import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile Development Blog",
  description:
    "Isimbi Emelyne's notes on learning mobile development and building responsive, cross-platform apps.",
};

export default function MobileBlogPage() {
  return (
    <article className="prose-slate max-w-none">
      <h1 className="text-2xl font-bold text-foreground">
        Mobile Development
      </h1>
      <p className="mt-4 text-slate-600">
        Mobile development is the newest area I&apos;m exploring. My goal is
        to eventually build apps that work well on phones and tablets, not
        just desktop browsers.
      </p>
      <p className="mt-4 text-slate-600">
        For now, I&apos;m focusing on responsive design principles — making
        sure every page in this very website looks good on mobile, tablet,
        and desktop screens using Tailwind&apos;s responsive utilities.
      </p>
      <h2 className="mt-8 text-lg font-semibold text-primary">
        Key takeaways so far
      </h2>
      <ul className="mt-3 list-inside list-disc space-y-2 text-slate-600">
        <li>Responsive design is the foundation of good mobile UX.</li>
        <li>Tailwind&apos;s breakpoints (sm, md, lg) make layouts adaptive.</li>
        <li>
          Frameworks like React Native can reuse React knowledge for mobile
          apps.
        </li>
        <li>Testing on multiple screen sizes early saves rework later.</li>
      </ul>
    </article>
  );
}
