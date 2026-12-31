import { NextResponse } from 'next/server';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const reference = searchParams.get('reference');
  const secretKey = process.env.PAYSTACK_SECRET_KEY;

  if (!reference || !secretKey) {
    return NextResponse.json({ error: 'Missing reference or secret key' }, { status: 400 });
  }

  const res = await fetch(`https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`, {
    headers: { Authorization: `Bearer ${secretKey}` },
    cache: 'no-store',
  });

  const data = await res.json();
  if (!res.ok || !data.status) {
    return NextResponse.json({ verified: false, error: data.message || 'Verification failed' }, { status: 400 });
  }

  return NextResponse.json({
    verified: data.data.status === 'success',
    reference: data.data.reference,
    amountNaira: data.data.amount / 100,
    email: data.data.customer?.email,
    metadata: data.data.metadata,
  });
}
