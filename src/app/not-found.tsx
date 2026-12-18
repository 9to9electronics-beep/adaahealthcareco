import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white py-32 dark:bg-slate-950">
      <div className="mx-auto max-w-xl px-6 text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-blue-600 uppercase">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          Page not found
        </h1>
        <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">
          The page you are looking for may have moved or no longer exists.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center min-h-11 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
