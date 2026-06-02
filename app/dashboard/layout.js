import Link from "next/link";
import { Container } from "@/components/container";

export default function DashboardLayout({ children }) {
  return (
    <main className="min-h-screen w-full">
      <Container className="pt-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">Dashboard</p>
            <h1 className="mt-2 font-heading text-2xl font-semibold text-white">Product control center</h1>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm text-slate-200">
            <Link href="/dashboard" className="rounded-full border border-white/10 px-4 py-2">
              Overview
            </Link>
            <Link href="/dashboard/billing" className="rounded-full border border-white/10 px-4 py-2">
              Billing
            </Link>
            <Link href="/dashboard/settings" className="rounded-full border border-white/10 px-4 py-2">
              Settings
            </Link>
          </nav>
        </header>
      </Container>
      {children}
    </main>
  );
}
