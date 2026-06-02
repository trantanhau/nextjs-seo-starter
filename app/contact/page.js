import { Container } from "@/components/container";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact",
  description: "A crawlable contact page with plain language and no friction.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Contact"
          title="Keep support and sales in one obvious place."
          description="This page doubles as a trust signal and a simple conversion funnel. Keep the form short and the promise clear."
        />
        <ContactForm />
      </Container>
    </main>
  );
}
