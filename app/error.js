"use client";

import Link from "next/link";

export default function Error({ error, reset }) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center px-6 py-16 lg:px-10">
      <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Something went wrong</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-white">
        We hit an unexpected error
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        The app failed to render this page. Try again, or go back home and continue from there.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-full bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white transition hover:bg-white/10"
        >
          Go home
        </Link>
      </div>
      {process.env.NODE_ENV === "development" ? (
        <pre className="mt-8 max-w-full overflow-auto rounded-2xl border border-white/10 bg-slate-950/80 p-4 text-xs text-slate-300">
          {String(error?.message ?? error)}
        </pre>
      ) : null}
    </main>
  );
}
