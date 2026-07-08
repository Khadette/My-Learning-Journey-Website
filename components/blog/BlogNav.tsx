"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/blog", label: "All" },
  { href: "/blog/frontend", label: "Frontend" },
  { href: "/blog/backend", label: "Backend" },
  { href: "/blog/mobile", label: "Mobile" },
];

export default function BlogNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Blog categories"
      className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2 md:hidden"
    >
      {tabs.map((tab) => {
        const isActive =
          tab.href === "/blog" ? pathname === "/blog" : pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-primary text-white"
                : "bg-slate-100 text-slate-600 hover:bg-primary/10 hover:text-primary"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
