/**
 * Vercel Serverless Function: POST /api/contact
 *
 * Orchestrates portfolio contact form emails via Resend (https://resend.com)
 * with zero extra runtime dependencies.
 *
 * Required env var in Vercel Project Settings:
 *   RESEND_API_KEY        — Your Resend API key (starts with "re_")
 *
 * Optional env vars:
 *   CONTACT_TO_EMAIL      — Recipient inbox (default: praveenjsuresh@gmail.com)
 *   CONTACT_FROM_EMAIL    — Verified sender (default: Portfolio <onboarding@resend.dev>)
 */

declare const process: {
  env: Record<string, string | undefined>;
};

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field for spam bots
}

const DEFAULT_TO_EMAIL = 'praveenjsuresh@gmail.com';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request): Promise<Response> {
  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return json({ error: 'Invalid JSON request body.' }, 400);
  }

  // Honeypot check: bots fill hidden fields; quietly accept without sending email
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return json({ ok: true, message: 'Message received.' }, 200);
  }

  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim() : '';
  const message =
    typeof payload.message === 'string' ? payload.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return json({ error: 'Please enter your name (2–100 characters).' }, 400);
  }

  if (!EMAIL_RE.test(email) || email.length > 200) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }

  if (message.length < 10 || message.length > 4000) {
    return json(
      { error: 'Please write a message between 10 and 4000 characters.' },
      400
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return json(
      {
        error:
          'Email service is not configured yet. Please email me directly or add RESEND_API_KEY in Vercel.',
        fallback: true,
      },
      503
    );
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM_EMAIL;

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

  const html = `
    <div style="background:#060505;color:#F2ECE1;font-family:Inter,Arial,sans-serif;padding:32px;border-radius:16px;border:1px solid rgba(242,236,225,0.12);">
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#E0222D;">
        New Portfolio Enquiry
      </p>
      <h2 style="margin:0 0 24px;font-size:24px;color:#F2ECE1;">
        ${safeName}
      </h2>
      <p style="margin:0 0 6px;font-family:monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A39E95;">
        Reply-To
      </p>
      <p style="margin:0 0 24px;font-size:15px;">
        <a href="mailto:${safeEmail}" style="color:#E0222D;text-decoration:none;">${safeEmail}</a>
      </p>
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#A39E95;">
        Message
      </p>
      <div style="background:#110E0E;border:1px solid rgba(242,236,225,0.1);border-radius:12px;padding:18px;font-size:15px;line-height:1.65;color:#F2ECE1;">
        ${safeMessage}
      </div>
    </div>
  `.trim();

  const text = `New Portfolio Enquiry\n\nFrom: ${name} <${email}>\n\n${message}`;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio enquiry from ${name}`,
        html,
        text,
      }),
    });

    if (!resendRes.ok) {
      const errData = (await resendRes.json().catch(() => ({}))) as {
        message?: string;
      };
      console.error('Resend API error:', resendRes.status, errData);
      return json(
        {
          error:
            'Could not deliver your message right now. Please try again or email me directly.',
          fallback: true,
        },
        502
      );
    }

    const data = (await resendRes.json().catch(() => ({}))) as { id?: string };
    return json({ ok: true, id: data.id }, 200);
  } catch (err) {
    console.error('Email dispatch failed:', err);
    return json(
      {
        error: 'Network error while sending message. Please try again shortly.',
        fallback: true,
      },
      500
    );
  }
}

export function GET(): Response {
  return json({ error: 'Method not allowed. Use POST.' }, 405);
}
