import Link from "next/link";

const categories = [
  { href: "/blog", label: "All Posts" },
  { href: "/blog/frontend", label: "Frontend" },
  { href: "/blog/backend", label: "Backend" },
  { href: "/blog/mobile", label: "Mobile Development" },
];

export default function BlogSidebar() {
  return (
    <aside className="w-full shrink-0 md:w-56">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Categories
      </h2>
      <ul className="mt-4 space-y-2">
        {categories.map((cat) => (
          <li key={cat.href}>
            <Link
              href={cat.href}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {cat.label}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
