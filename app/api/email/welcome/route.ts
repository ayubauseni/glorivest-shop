import { NextResponse } from 'next/server';
import { sendResendEmail, welcomeEmailHtml } from '@/lib/email/resend';

export async function POST(req: Request) {
  try {
    const { email, fullName } = await req.json();
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });

    const result = await sendResendEmail({
      to: email,
      subject: 'Welcome to GLORIVEST.',
      html: welcomeEmailHtml(fullName || email.split('@')[0]),
    });

    if (!result.ok) return NextResponse.json(result, { status: 502 });
    return NextResponse.json({ sent: true, id: result.id });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Failed to send welcome email' }, { status: 500 });
  }
}
