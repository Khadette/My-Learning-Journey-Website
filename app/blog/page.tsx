import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Browse all of Isimbi Emelyne's learning notes covering frontend, backend, and mobile development.",
};

const posts = [
  {
    href: "/blog/frontend",
    title: "Frontend Development",
    excerpt:
      "What I'm learning about React, Next.js, and building interfaces with Tailwind CSS.",
  },
  {
    href: "/blog/backend",
    title: "Backend Development",
    excerpt:
      "Notes on APIs, databases, and server-side logic as I explore backend concepts.",
  },
  {
    href: "/blog/mobile",
    title: "Mobile Development",
    excerpt:
      "Early steps into building mobile-friendly and cross-platform applications.",
  },
];

export default function BlogPage() {
  return (
    <div className="space-y-6">
      {posts.map((post) => (
        <Link
          key={post.href}
          href={post.href}
          className="block rounded-2xl border border-slate-200 p-6 shadow-sm transition-colors hover:border-primary"
        >
          <h2 className="text-lg font-semibold text-primary">
            {post.title}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{post.excerpt}</p>
        </Link>
      ))}
    </div>
  );
}
