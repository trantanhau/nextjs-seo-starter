import Link from "next/link";

const baseClassName =
  "inline-flex items-center justify-center rounded-full px-6 py-3 font-medium transition";

export function PrimaryButton({ href, children, variant = "solid" }) {
  const className =
    variant === "ghost"
      ? `${baseClassName} border border-white/15 bg-white/5 text-white hover:bg-white/10`
      : `${baseClassName} bg-cyan-400 text-slate-950 hover:bg-cyan-300`;

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
