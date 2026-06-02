export default function Loading() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-6 px-6 py-10 lg:px-10">
      <div className="h-6 w-40 rounded-full bg-white/10" />
      <div className="h-20 w-full max-w-4xl rounded-3xl bg-white/10" />
      <div className="h-8 w-full max-w-3xl rounded-full bg-white/10" />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-48 rounded-3xl bg-white/10" />
        <div className="h-48 rounded-3xl bg-white/10" />
        <div className="h-48 rounded-3xl bg-white/10" />
      </div>
    </main>
  );
}
