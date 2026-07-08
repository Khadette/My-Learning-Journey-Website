import BlogHeader from "@/components/blog/BlogHeader";
import BlogSidebar from "@/components/blog/BlogSidebar";
import BlogNav from "@/components/blog/BlogNav";

// This is a NESTED layout: it wraps every page under /blog/*
// (blog/page.tsx, blog/frontend, blog/backend, blog/mobile)
// while still being wrapped itself by the root layout in app/layout.tsx.
export default function BlogLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col">
      <BlogHeader />
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10 sm:px-6 md:flex-row lg:px-8">
        <BlogNav />
        <BlogSidebar />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
