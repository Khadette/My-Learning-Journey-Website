export default function BlogHeader() {
  return (
    <div className="border-b border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-medium uppercase tracking-wide text-secondary-dark">
          Blog
        </p>
        <h1 className="mt-1 text-3xl font-bold text-foreground sm:text-4xl">
          Notes From My Learning Journey
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Short write-ups on what I&apos;m learning across frontend, backend,
          and mobile development.
        </p>
      </div>
    </div>
  );
}
