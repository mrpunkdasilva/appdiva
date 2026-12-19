import type { APIRoute } from 'astro';
import { Resend } from 'resend';

import { getDatabase } from '../../lib/mongodb';

export const prerender = false;

type WaitlistType = 'pro' | 'download';

interface WaitlistPayload {
  type?: WaitlistType;
  name?: string;
  contact?: string;
  specialty?: string;
  mode?: string;
  platform?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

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

  if (!name || !contact) {
    return jsonResponse({ error: 'Name and contact are required.' }, 400);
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
    if (EMAIL_REGEX.test(contact)) {
      const safeName = escapeHtml(name);
      const safePlatform = escapeHtml(entry.platform ?? 'iOS / Android');
      const subject =
        type === 'pro'
          ? 'Sua vaga na lista de espera Diva Pro foi confirmada'
          : 'Você está na lista de lançamento do app Diva';
      const html =
        type === 'pro'
          ? `<p>Olá, ${safeName}!</p><p>Recebemos sua inscrição na lista de espera da <strong>Turma Fundadora Diva Pro</strong>.</p><p>Avisaremos você em primeira mão assim que abrirmos o acesso na sua cidade.</p><p>Com carinho,<br/>Equipe Diva</p>`
          : `<p>Olá, ${safeName}!</p><p>Seu contato foi salvo para o lançamento oficial do aplicativo <strong>Diva</strong> (${safePlatform}).</p><p>Assim que o app chegar às lojas, enviaremos o link direto para você.</p><p>Com carinho,<br/>Equipe Diva</p>`;

      tasks.push(
        resend.emails.send({
          from: fromEmail,
          to: contact,
          subject,
          html,
        }),
      );
    }

    // Notify the team if a notification inbox is configured
    if (notifyEmail) {
      const safeName = escapeHtml(name);
      const safeContact = escapeHtml(contact);
      tasks.push(
        resend.emails.send({
          from: fromEmail,
          to: notifyEmail,
          subject: `[Diva Waitlist - ${type === 'pro' ? 'Diva Pro' : 'Download'}] ${name}`,
          html: `<p>Nova inscrição na lista de espera:</p><ul><li><strong>Tipo:</strong> ${type}</li><li><strong>Nome:</strong> ${safeName}</li><li><strong>Contato:</strong> ${safeContact}</li>${
            entry.specialty ? `<li><strong>Especialidade:</strong> ${escapeHtml(entry.specialty)}</li>` : ''
          }${entry.mode ? `<li><strong>Atendimento:</strong> ${escapeHtml(entry.mode)}</li>` : ''}${
            entry.platform ? `<li><strong>Plataforma:</strong> ${escapeHtml(entry.platform)}</li>` : ''
          }</ul>`,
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
