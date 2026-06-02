import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-start justify-center px-6 py-16 lg:px-10">
      <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">404</p>
      <h1 className="mt-4 font-heading text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        The page you are looking for does not exist, was moved, or never existed. Return to the
        homepage to keep exploring the starter kit.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-cyan-400 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
      >
        Go home
      </Link>
    </main>
  );
}
