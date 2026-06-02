import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Settings",
  description: "Manage profile and workspace settings.",
  path: "/dashboard/settings",
  noindex: true,
});

export default function DashboardSettingsPage() {
  return (
    <section className="w-full">
      <Container className="py-16">
        <SectionHeading
          eyebrow="Settings"
          title="Workspace settings placeholder."
          description="Use this route for profile, workspace, or notification settings when you expand the product."
        />
      </Container>
    </section>
  );
}
