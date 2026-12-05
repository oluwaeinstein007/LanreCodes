import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const TO_EMAIL = process.env.CONTACT_EMAIL ?? 'slanre26@gmail.com';

const LIMITS = { name: 120, email: 200, subject: 200, message: 5000 } as const;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
    }

    // Honeypot: real users never see or fill this field. Pretend success for bots.
    if (typeof body.company === 'string' && body.company.trim() !== '') {
      return NextResponse.json({ success: true });
    }

    const fields = {} as Record<keyof typeof LIMITS, string>;
    for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
      const value = typeof body[key] === 'string' ? body[key].trim() : '';
      if (!value) return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
      if (value.length > LIMITS[key]) {
        return NextResponse.json({ error: `The ${key} field is too long.` }, { status: 400 });
      }
      fields[key] = value;
    }
    if (!EMAIL_RE.test(fields.email)) {
      return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
    }

    // Created per request so builds and previews without the secret still work.
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not set; contact form is disabled.');
      return NextResponse.json({ error: 'The contact form is temporarily unavailable. Please email me directly.' }, { status: 503 });
    }
    const resend = new Resend(apiKey);

    const name = escapeHtml(fields.name);
    const email = escapeHtml(fields.email);
    const subject = escapeHtml(fields.subject);
    const message = escapeHtml(fields.message);

    const { error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: TO_EMAIL,
      replyTo: fields.email,
      // Strip line breaks so the subject header can't be split.
      subject: `[Portfolio] ${fields.subject.replace(/[\r\n]+/g, ' ')}`,
      text: `Name: ${fields.name}\nEmail: ${fields.email}\nSubject: ${fields.subject}\n\n${fields.message}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3b82f6; margin-bottom: 4px;">New message from your portfolio</h2>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
          <p><strong>Subject:</strong> ${subject}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email.' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
