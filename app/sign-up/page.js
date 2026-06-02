import { Container } from "@/components/container";
import { AuthForm } from "@/components/auth-form";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = buildMetadata({
  title: "Sign Up",
  description: "Create an account to launch your product with a ready-to-ship starter kit.",
  path: "/sign-up",
  noindex: true,
});

export default function SignUpPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            eyebrow="Auth"
            title="Create your account."
            description="This starter kit ships with a clean auth flow so you can move from idea to production without rebuilding the basics."
          />
          <AuthForm mode="sign-up" />
          <p className="mt-4 text-sm text-slate-300">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-cyan-200 underline underline-offset-4">
              Sign in
            </Link>
          </p>
        </div>
      </Container>
    </main>
  );
}
