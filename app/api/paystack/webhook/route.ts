import crypto from 'crypto';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) return NextResponse.json({ error: 'Missing secret key' }, { status: 500 });

  const rawBody = await req.text();
  const signature = req.headers.get('x-paystack-signature');

  const expected = crypto.createHmac('sha512', secretKey).update(rawBody).digest('hex');
  if (!signature || signature !== expected) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  const event = JSON.parse(rawBody);

  if (event.event === 'charge.success') {
    const tx = event.data;
    console.log('✅ Paystack charge.success:', {
      reference: tx.reference,
      amountNaira: tx.amount / 100,
      email: tx.customer?.email,
      metadata: tx.metadata,
    });
    // Next milestone: update order status to 'paid' & deduct stock in Supabase here
  }

  return NextResponse.json({ received: true });
}
