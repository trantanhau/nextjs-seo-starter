import { NextResponse } from "next/server";
import { waitlistSchema } from "@/lib/validators";
import { escapeHtml, sendEmail } from "@/lib/email";
import { db } from "@/lib/db";
import { getEmailConfig } from "@/lib/env";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = waitlistSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid waitlist payload." }, { status: 400 });
  }

  await db.waitlistLead.upsert({
    where: { email: parsed.data.email.toLowerCase() },
    update: {
      name: parsed.data.name || null,
      website: parsed.data.website || null,
    },
    create: {
      name: parsed.data.name || null,
      email: parsed.data.email.toLowerCase(),
      website: parsed.data.website || null,
    },
  });

  const { waitlistToEmail } = getEmailConfig();
  if (waitlistToEmail) {
    await sendEmail({
      to: waitlistToEmail,
      subject: "New waitlist signup",
      html: `<p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p><p><strong>Name:</strong> ${escapeHtml(parsed.data.name || "-")}</p><p><strong>Website:</strong> ${escapeHtml(parsed.data.website || "-")}</p>`,
      text: `Email: ${parsed.data.email}\nName: ${parsed.data.name || "-"}\nWebsite: ${parsed.data.website || "-"}`,
    }).catch(() => null);
  }

  return NextResponse.json({ ok: true });
}
