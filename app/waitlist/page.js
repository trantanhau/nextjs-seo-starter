import { Container } from "@/components/container";
import { WaitlistForm } from "@/components/waitlist-form";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Waitlist",
  description: "Join the waitlist to be first in line when the product launches.",
  path: "/waitlist",
});

export default function WaitlistPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <div className="mx-auto max-w-2xl">
          <SectionHeading
            eyebrow="Waitlist"
            title="Collect interest before launch."
            description="A waitlist page is useful for validation, early distribution, and email capture without building the full product yet."
          />
          <WaitlistForm />
        </div>
      </Container>
    </main>
  );
}
