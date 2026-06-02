export default function Loading() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-6 py-16 lg:px-10">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="h-4 w-28 rounded-full bg-white/10" />
        <div className="mt-4 h-10 w-3/4 rounded-full bg-white/10" />
        <div className="mt-5 h-6 w-full rounded-full bg-white/10" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="h-32 rounded-2xl bg-white/10" />
          <div className="h-32 rounded-2xl bg-white/10" />
        </div>
      </div>
    </main>
  );
}
