export type WaitlistType = 'pro' | 'download';

export interface WaitlistEmailEntry {
  type: WaitlistType;
  name: string;
  contact: string;
  specialty?: string | null;
  mode?: string | null;
  platform?: string | null;
  createdAt?: Date;
}

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

interface EmailShellOptions {
  preheader: string;
  badge: string;
  title: string;
  bodyHtml: string;
  footerNote: string;
}

interface DetailRow {
  label: string;
  value: string;
}

/**
 * Escapes special HTML characters to prevent injection in email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderDetailRows(rows: DetailRow[]): string {
  if (rows.length === 0) return '';

  const rowsHtml = rows
    .map(
      ({ label, value }, index) => `
        <tr>
          <td style="padding: 10px 0; border-bottom: ${index === rows.length - 1 ? 'none' : '1px solid #E2D7D9'}; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 13px; line-height: 18px; color: #504348; width: 42%; vertical-align: top;">
            ${escapeHtml(label)}
          </td>
          <td style="padding: 10px 0; border-bottom: ${index === rows.length - 1 ? 'none' : '1px solid #E2D7D9'}; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 20px; font-weight: 700; color: #1F1A1C; text-align: right; vertical-align: top;">
            ${escapeHtml(value)}
          </td>
        </tr>`,
    )
    .join('');

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin: 20px 0 0; background-color: #FCF1F3; border: 1px solid #D4C2C7; border-radius: 12px;">
      <tr>
        <td style="padding: 12px 18px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            ${rowsHtml}
          </table>
        </td>
      </tr>
    </table>`;
}

function renderEmailShell({ preheader, badge, title, bodyHtml, footerNote }: EmailShellOptions): string {
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin: 0; padding: 0; background-color: #FFF8F8; color: #1F1A1C; -webkit-font-smoothing: antialiased;">
    <span style="display: none !important; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0; overflow: hidden; mso-hide: all;">
      ${escapeHtml(preheader)}
    </span>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #FFF8F8; padding: 32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 580px; background-color: #FFFFFF; border: 1px solid #D4C2C7; border-radius: 16px; overflow: hidden;">
            <tr>
              <td style="padding: 28px 32px 20px; border-bottom: 1px solid #F1E5E8; background-color: #FFFFFF;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="font-family: 'Cormorant Garamond', Georgia, serif; font-size: 30px; line-height: 32px; font-weight: 700; color: #1F0010; letter-spacing: -0.5px;">
                      diva
                    </td>
                    <td align="right">
                      <span style="display: inline-block; padding: 5px 12px; border-radius: 9999px; background-color: #FED9E6; color: #4F2037; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 11px; line-height: 14px; font-weight: 700; letter-spacing: 0.4px; text-transform: uppercase;">
                        ${escapeHtml(badge)}
                      </span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding: 32px;">
                <h1 style="margin: 0 0 16px; font-family: 'Cormorant Garamond', Georgia, serif; font-size: 28px; line-height: 34px; font-weight: 600; color: #1F0010;">
                  ${escapeHtml(title)}
                </h1>
                ${bodyHtml}
              </td>
            </tr>
            <tr>
              <td style="padding: 20px 32px; background-color: #FCF1F3; border-top: 1px solid #F1E5E8;">
                <p style="margin: 0 0 6px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 18px; color: #504348;">
                  ${escapeHtml(footerNote)}
                </p>
                <p style="margin: 0; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 12px; line-height: 18px; color: #827378;">
                  &copy; 2026 Diva &middot; Ecossistema de servi&ccedil;os femininos. Feito de mulher para mulher.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

/**
 * Builds the confirmation email sent to a user who joined the waitlist.
 */
export function buildWaitlistConfirmationEmail(entry: WaitlistEmailEntry): EmailContent {
  const safeName = escapeHtml(entry.name);

  if (entry.type === 'pro') {
    const details: DetailRow[] = [];
    if (entry.specialty) details.push({ label: 'Especialidade', value: entry.specialty });
    if (entry.mode) details.push({ label: 'Formato de atendimento', value: entry.mode });

    const subject = 'Sua inscrição na Turma Fundadora Diva Pro foi confirmada';
    const html = renderEmailShell({
      preheader: 'Recebemos seu cadastro na lista de espera da Turma Fundadora Diva Pro.',
      badge: 'Diva Pro',
      title: `Bem-vinda, ${entry.name}.`,
      bodyHtml: `
        <p style="margin: 0 0 14px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 24px; color: #1F1A1C;">
          Ol&aacute;, <strong>${safeName}</strong>! Confirmamos o seu cadastro na lista de espera da <strong>Turma Fundadora Diva Pro</strong>.
        </p>
        <p style="margin: 0 0 14px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 24px; color: #504348;">
          Estamos preparando a abertura por regi&atilde;o para garantir uma experi&ecirc;ncia pr&oacute;xima e sem atritos. Assim que liberarmos o acesso na sua cidade, entraremos em contato em primeira m&atilde;o com o convite para configurar seu perfil e suas ofertas.
        </p>
        ${renderDetailRows(details)}
        <p style="margin: 24px 0 0; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 22px; color: #1F1A1C;">
          Com carinho,<br />
          <strong style="color: #1F0010;">Equipe Diva</strong>
        </p>`,
      footerNote: 'Você recebeu este e-mail porque solicitou acesso antecipado como especialista Diva Pro.',
    });

    const textLines = [
      `Olá, ${entry.name}!`,
      '',
      'Confirmamos o seu cadastro na lista de espera da Turma Fundadora Diva Pro.',
      'Assim que abrirmos o acesso na sua cidade, avisaremos você em primeira mão.',
    ];
    if (entry.specialty) textLines.push(`Especialidade: ${entry.specialty}`);
    if (entry.mode) textLines.push(`Formato de atendimento: ${entry.mode}`);
    textLines.push('', 'Com carinho,', 'Equipe Diva');

    return { subject, html, text: textLines.join('\n') };
  }

  const platform = entry.platform ?? 'iOS / Android';
  const subject = 'Você está na lista de lançamento do app Diva';
  const html = renderEmailShell({
    preheader: `Seu contato foi salvo para o lançamento do app Diva (${platform}).`,
    badge: 'Lista de Lançamento',
    title: `Seu lugar está garantido, ${entry.name}.`,
    bodyHtml: `
      <p style="margin: 0 0 14px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 24px; color: #1F1A1C;">
        Ol&aacute;, <strong>${safeName}</strong>! Salvamos seu contato para o lan&ccedil;amento oficial do aplicativo <strong>Diva</strong>.
      </p>
      <p style="margin: 0 0 14px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 24px; color: #504348;">
        Assim que o aplicativo estiver dispon&iacute;vel nas lojas, enviaremos o link direto para voc&ecirc; baixar e explorar ofertas de c&iacute;lios, manicure, bem-estar, sa&uacute;de e est&eacute;tica com especialistas mulheres.
      </p>
      ${renderDetailRows([{ label: 'Plataforma selecionada', value: platform }])}
      <p style="margin: 24px 0 0; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 14px; line-height: 22px; color: #1F1A1C;">
        Com carinho,<br />
        <strong style="color: #1F0010;">Equipe Diva</strong>
      </p>`,
    footerNote: 'Você recebeu este e-mail porque se cadastrou para ser avisada no lançamento do aplicativo Diva.',
  });

  const text = [
    `Olá, ${entry.name}!`,
    '',
    `Salvamos seu contato para o lançamento oficial do aplicativo Diva (${platform}).`,
    'Assim que o app estiver disponível nas lojas, enviaremos o link direto para você.',
    '',
    'Com carinho,',
    'Equipe Diva',
  ].join('\n');

  return { subject, html, text };
}

/**
 * Builds the internal notification email sent to the Diva team on new registrations.
 */
export function buildWaitlistNotificationEmail(entry: WaitlistEmailEntry): EmailContent {
  const isPro = entry.type === 'pro';
  const typeLabel = isPro ? 'Diva Pro' : 'Download do App';
  const timestamp = (entry.createdAt ?? new Date()).toLocaleString('pt-BR', {
    timeZone: 'America/Sao_Paulo',
  });

  const details: DetailRow[] = [
    { label: 'Tipo de inscrição', value: typeLabel },
    { label: 'Nome', value: entry.name },
    { label: 'Contato', value: entry.contact },
  ];

  if (entry.specialty) details.push({ label: 'Especialidade', value: entry.specialty });
  if (entry.mode) details.push({ label: 'Atendimento', value: entry.mode });
  if (entry.platform) details.push({ label: 'Plataforma', value: entry.platform });
  details.push({ label: 'Data (BRT)', value: timestamp });

  const subject = `[Diva Waitlist · ${typeLabel}] ${entry.name}`;
  const html = renderEmailShell({
    preheader: `Nova inscrição de ${entry.name} (${typeLabel}).`,
    badge: typeLabel,
    title: 'Nova inscrição na lista de espera',
    bodyHtml: `
      <p style="margin: 0 0 8px; font-family: 'Lato', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 15px; line-height: 24px; color: #504348;">
        Um novo cadastro foi registrado no banco de dados da lista de espera.
      </p>
      ${renderDetailRows(details)}`,
    footerNote: 'Notificação automática interna gerada pela API /api/waitlist.',
  });

  const text = [
    `Nova inscrição na lista de espera (${typeLabel})`,
    '',
    ...details.map((row) => `${row.label}: ${row.value}`),
  ].join('\n');

  return { subject, html, text };
}
