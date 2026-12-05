'use server';

import { cookies, headers } from 'next/headers';
import { checkBotId } from 'botid/server';
import { Resend } from 'resend';
import { ATTRIBUTION_COOKIE, describeAttribution, parseAttribution, type Attribution } from '@/lib/attribution';
import { COMPANY_SIZES, TOPICS, TOPIC_LABELS, type Topic } from '@/lib/contact-options';
import { enquiryEmailHtml } from '@/lib/contact-email';

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  companySize?: string;
  topic?: string;
  message: string;
  /** Honeypot: real users never fill this in. */
  website?: string;
  /** Milliseconds between the form showing up and the submit. */
  elapsed?: number;
}

export interface ContactResult {
  success: boolean;
  error?: 'invalid' | 'send';
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

// Nobody types a real enquiry this fast; scripts do.
const MIN_FILL_MS = 2500;

// At most RATE_MAX enquiries per IP in RATE_WINDOW_MS. Kept in memory: Fluid
// Compute reuses instances, so this stops bursts; the per-e-mail check in the
// database below holds across instances.
const RATE_WINDOW_MS = 10 * 60_000;
const RATE_MAX = 3;
const recentByIp = new Map<string, number[]>();

function ipOverLimit(ip: string): boolean {
  const now = Date.now();
  const hits = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.push(now);
  recentByIp.set(ip, hits);
  if (recentByIp.size > 5000) recentByIp.clear();
  return hits.length > RATE_MAX;
}

async function emailOverLimit(email: string): Promise<boolean> {
  try {
    const { prisma } = await import('@/lib/prisma');
    const count = await prisma.enquiry.count({
      where: { email, createdAt: { gt: new Date(Date.now() - 60 * 60_000) } },
    });
    return count >= 5;
  } catch {
    return false; // No database: the e-mail still goes out.
  }
}

export async function sendContact(data: ContactPayload): Promise<ContactResult> {
  // Bots get a fake success so they don't retry.
  if (clean(data.website, 200)) return { success: true };
  if (typeof data.elapsed === 'number' && data.elapsed < MIN_FILL_MS) return { success: true };
  // Vercel BotID (invisible challenge, see src/instrumentation-client.ts). Always passes in dev.
  if ((await checkBotId()).isBot) return { success: true };

  const name = clean(data.name, 120);
  const email = clean(data.email, 200);
  const phone = clean(data.phone, 40);
  const company = clean(data.company, 160);
  const companySize = (COMPANY_SIZES as readonly string[]).includes(data.companySize ?? '') ? data.companySize! : '';
  const topic = (TOPICS as readonly string[]).includes(data.topic ?? '') ? (data.topic as Topic) : 'jine';
  const message = clean(data.message, 5000);

  if (!name || !EMAIL_RE.test(email) || message.length < 5) {
    return { success: false, error: 'invalid' };
  }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (ipOverLimit(ip) || (await emailOverLimit(email))) {
    console.warn('[sendContact] rate limited', { ip });
    return { success: false, error: 'send' };
  }

  const attribution = parseAttribution((await cookies()).get(ATTRIBUTION_COOKIE)?.value);
  const source = describeAttribution(attribution);

  const subject = `${topic === 'startup' ? 'Startup Support' : 'Poptávka'}: ${company || name}`;
  // Plain-text version for clients that do not show HTML. Optional fields that
  // were left empty are dropped, so no blank lines are left in their place.
  const fields = [
    `Jméno: ${name}`,
    `E-mail: ${email}`,
    phone && `Telefon: ${phone}`,
    company && `Firma: ${company}`,
    companySize && `Velikost: ${companySize}`,
    `Téma: ${TOPIC_LABELS[topic]}`,
    `Zdroj: ${source}`,
    attribution.landingPage && `Vstupní stránka: ${attribution.landingPage}`,
  ].filter(Boolean);
  const text = `${fields.join('\n')}\n\n${message}`;
  const html = enquiryEmailHtml({
    subject,
    topic: TOPIC_LABELS[topic],
    name,
    email,
    phone,
    company,
    companySize,
    message,
    sentAt: new Date(),
    source,
    landingPage: attribution.landingPage,
  });

  // Kept for the admin dashboard. Never in the way of the e-mail: if the database
  // is down (or the migration has not reached it yet), the enquiry still goes out.
  const id = await saveEnquiry({ topic, name, email, phone, company, companySize, message }, attribution);

  if (!process.env.RESEND_API_KEY) {
    // Local dev without Resend: log instead of failing.
    console.info('[sendContact] RESEND_API_KEY missing, would send:\n' + subject + '\n' + text);
    return { success: true };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error } = await resend.emails.send({
      from: 'Zephyron Website <noreply@zephyron.tech>',
      to: 'hello@zephyron.tech',
      replyTo: email,
      subject,
      text,
      html,
    });
    if (error) throw error;
    if (id) await markEmailSent(id);
    return { success: true };
  } catch (err) {
    console.error('[sendContact] Resend error:', err);
    return { success: false, error: 'send' };
  }
}

async function saveEnquiry(e: {
  topic: Topic;
  name: string;
  email: string;
  phone: string;
  company: string;
  companySize: string;
  message: string;
}, a: Attribution): Promise<string | null> {
  try {
    // Imported here: the client throws at load without DATABASE_URL, and that must not take the form down.
    const { prisma } = await import('@/lib/prisma');
    const row = await prisma.enquiry.create({
      data: {
        ...e,
        phone: e.phone || null,
        company: e.company || null,
        companySize: e.companySize || null,
        source: a.source ?? null,
        medium: a.medium ?? null,
        campaign: a.campaign ?? null,
        landingPage: a.landingPage ?? null,
        referrer: a.referrer ?? null,
      },
      select: { id: true },
    });
    return row.id;
  } catch (err) {
    console.error('[sendContact] could not store the enquiry:', err);
    return null;
  }
}

async function markEmailSent(id: string) {
  try {
    const { prisma } = await import('@/lib/prisma');
    await prisma.enquiry.update({ where: { id }, data: { emailSent: true } });
  } catch {
    // The row stays emailSent=false; the e-mail itself went out.
  }
}
