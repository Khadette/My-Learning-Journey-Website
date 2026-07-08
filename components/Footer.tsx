export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-4 py-8 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-foreground">
          Isimbi Emelyne &mdash; My Learning Journey
        </p>
        <p className="text-xs text-slate-500">
          Built with Next.js (App Router) &amp; Tailwind CSS &copy;{" "}
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
