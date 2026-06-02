import { z } from "zod";

export const emailSchema = z.string().trim().email();

export const passwordSchema = z.string().min(8).max(128);

export const authSignUpSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  password: passwordSchema,
});

export const authSignInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  message: z.string().trim().min(20).max(2000),
});

export const waitlistSchema = z.object({
  name: z.string().trim().min(2).max(80).optional().default(""),
  email: emailSchema,
  website: z.string().trim().url().optional().or(z.literal("")).default(""),
});

export const checkoutSchema = z.object({
  plan: z.enum(["pro", "starter"]).default("pro"),
});
