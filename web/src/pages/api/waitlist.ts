import type { APIRoute } from 'astro';
import { Resend } from 'resend';

import {
  buildWaitlistConfirmationEmail,
  buildWaitlistNotificationEmail,
  type WaitlistType,
} from '../../lib/email-templates';
import { getDatabase } from '../../lib/mongodb';
import { isEmailContact, isValidContact } from '../../lib/validation';

export const prerender = false;

interface WaitlistPayload {
  type?: WaitlistType;
  name?: string;
  contact?: string;
  specialty?: string;
  mode?: string;
  platform?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export const POST: APIRoute = async ({ request }) => {
  let payload: WaitlistPayload;
  try {
    payload = (await request.json()) as WaitlistPayload;
  } catch {
    return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
  }

  const type = payload.type;
  const name = payload.name?.trim();
  const contact = payload.contact?.trim();

  if (type !== 'pro' && type !== 'download') {
    return jsonResponse({ error: 'Invalid waitlist type.' }, 400);
  }

  if (!name || name.length < 2) {
    return jsonResponse({ error: 'Informe seu nome completo.' }, 400);
  }

  if (!contact || !isValidContact(contact)) {
    return jsonResponse({ error: 'Informe um WhatsApp com DDD ou um e-mail válido.' }, 400);
  }

  const entry = {
    type,
    name,
    contact,
    specialty: type === 'pro' ? payload.specialty?.trim() || null : null,
    mode: type === 'pro' ? payload.mode?.trim() || null : null,
    platform: type === 'download' ? payload.platform?.trim() || null : null,
    createdAt: new Date(),
  };

  try {
    const db = await getDatabase();
    await db.collection('waitlist').insertOne(entry);
  } catch (err) {
    console.error('MongoDB waitlist insert failed:', err);
    return jsonResponse({ error: 'Could not save your registration right now.' }, 500);
  }

  const resendApiKey = import.meta.env.RESEND_API_KEY ?? process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const resend = new Resend(resendApiKey);
    const fromEmail =
      import.meta.env.RESEND_FROM_EMAIL ??
      process.env.RESEND_FROM_EMAIL ??
      'Diva <onboarding@resend.dev>';
    const notifyEmail =
      import.meta.env.WAITLIST_NOTIFY_EMAIL ?? process.env.WAITLIST_NOTIFY_EMAIL;

    const tasks: Promise<unknown>[] = [];

    // Send confirmation email when the user provided an email address
    if (isEmailContact(contact)) {
      const confirmationEmail = buildWaitlistConfirmationEmail(entry);
      tasks.push(
        resend.emails.send({
          from: fromEmail,
          to: contact,
          subject: confirmationEmail.subject,
          html: confirmationEmail.html,
          text: confirmationEmail.text,
        }),
      );
    }

    // Notify the team if a notification inbox is configured
    if (notifyEmail) {
      const notificationEmail = buildWaitlistNotificationEmail(entry);
      tasks.push(
        resend.emails.send({
          from: fromEmail,
          to: notifyEmail,
          subject: notificationEmail.subject,
          html: notificationEmail.html,
          text: notificationEmail.text,
        }),
      );
    }

    if (tasks.length > 0) {
      const results = await Promise.allSettled(tasks);
      for (const result of results) {
        if (result.status === 'rejected') {
          console.error('Resend notification failed:', result.reason);
        }
      }
    }
  }

  return jsonResponse({ ok: true }, 201);
};
