interface ContactRequestBody {
  name?: string;
  email?: string;
  projectType?: string;
  message?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request): Promise<Response> {
  try {
    const body = (await request.json()) as ContactRequestBody;
    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const projectType = (body.projectType || 'General Inquiry').trim();
    const message = (body.message || '').trim();

    if (name.length < 2) {
      return Response.json({ ok: false, error: 'Please enter your full name.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }
    if (message.length < 15) {
      return Response.json(
        { ok: false, error: 'Please share a brief overview (15+ characters).' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL || 'knyokolodi@gmail.com';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

    if (!apiKey) {
      return Response.json(
        {
          ok: false,
          error:
            'Email delivery is not configured yet. Please reach out directly at knyokolodi@gmail.com.',
        },
        { status: 503 }
      );
    }

    const refId = `KN-${Date.now().toString(36).toUpperCase()}`;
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
        subject: `[Portfolio ${refId}] ${projectType} — ${name}`,
        html: `
          <h2>New Portfolio Inquiry (${escapeHtml(refId)})</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Type:</strong> ${escapeHtml(projectType)}</p>
          <hr />
          <p style="white-space:pre-wrap;">${escapeHtml(message)}</p>
        `,
      }),
    });

    if (!resendRes.ok) {
      return Response.json(
        {
          ok: false,
          error: 'Unable to deliver email right now. Please email knyokolodi@gmail.com directly.',
        },
        { status: 502 }
      );
    }

    const firstName = name.split(/\s+/)[0] || 'there';
    return Response.json({
      ok: true,
      refId,
      message: `Thank you, ${firstName}. Your inquiry has been delivered (${refId}).`,
    });
  } catch {
    return Response.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
