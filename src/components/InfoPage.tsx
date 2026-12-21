import Link from "next/link";

const eyebrowClass =
  "text-[11px] font-black tracking-[0.2em] text-emerald-700 uppercase dark:text-emerald-400";

/** Shared shell for the small static information pages (about, privacy, etc.). */
export function InfoPage({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  children: React.ReactNode;
}) {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-5 py-10 sm:px-8 sm:py-14">
      <header className="flex flex-col gap-3">
        <p className={eyebrowClass}>{eyebrow}</p>
        <h1 className="text-4xl font-black tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          {title}
        </h1>
        {lead ? (
          <p className="max-w-2xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
            {lead}
          </p>
        ) : null}
      </header>

      <div className="flex flex-col gap-6">{children}</div>

      <nav
        aria-label="Information pages"
        className="flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-200 pt-6 text-sm font-bold dark:border-slate-800"
      >
        <Link href="/" className="text-emerald-700 hover:underline dark:text-emerald-400">
          ← Home
        </Link>
        <Link href="/about/" className="text-slate-600 hover:underline dark:text-slate-400">
          About
        </Link>
        <Link href="/open-source/" className="text-slate-600 hover:underline dark:text-slate-400">
          Open Data
        </Link>
        <Link href="/privacy/" className="text-slate-600 hover:underline dark:text-slate-400">
          Privacy
        </Link>
        <Link href="/terms/" className="text-slate-600 hover:underline dark:text-slate-400">
          Terms
        </Link>
      </nav>
    </main>
  );
}

export function InfoSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-bold text-slate-950 dark:text-white">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-base leading-relaxed text-slate-700 [&_a]:font-semibold [&_a]:text-emerald-700 [&_a]:underline-offset-4 [&_a]:hover:underline dark:text-slate-300 dark:[&_a]:text-emerald-400">
        {children}
      </div>
    </section>
  );
}
