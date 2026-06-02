import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/validators";
import { escapeHtml, sendEmail } from "@/lib/email";
import { db } from "@/lib/db";
import { getEmailConfig } from "@/lib/env";

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid contact form payload." }, { status: 400 });
  }

  await db.contactMessage.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
    },
  });

  const { contactToEmail } = getEmailConfig();
  if (contactToEmail) {
    await sendEmail({
      to: contactToEmail,
      subject: `New contact message from ${parsed.data.name}`,
      html: `<p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p><p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p><p>${escapeHtml(parsed.data.message)}</p>`,
      text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\n\n${parsed.data.message}`,
    }).catch(() => null);
  }

  return NextResponse.json({ ok: true });
}
