import { Container } from "@/components/container";
import { AuthForm } from "@/components/auth-form";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Sign In",
  description: "Sign in to your account and continue building your product.",
  path: "/sign-in",
  noindex: true,
});

export default function SignInPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            eyebrow="Auth"
            title="Welcome back."
            description="Use the sign-in flow to access your dashboard, billing, and project settings."
          />
          <AuthForm mode="sign-in" />
          <p className="mt-4 text-sm text-slate-300">
            New here?{" "}
            <Link href="/sign-up" className="text-cyan-200 underline underline-offset-4">
              Create an account
            </Link>
          </p>
        </div>
      </Container>
    </main>
  );
}
