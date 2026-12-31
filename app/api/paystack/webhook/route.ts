import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { sendResendEmail, orderConfirmationHtml } from '@/lib/email/resend';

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
    const supabase = createSupabaseAdminClient();
    const meta = tx.metadata || {};
    const items = Array.isArray(meta.items) ? meta.items : [];
    const email = tx.customer?.email || '';

    const { data: order, error: orderErr } = await supabase
      .from('orders')
      .upsert(
        {
          order_number: tx.reference,
          email,
          status: 'paid',
          currency: 'NGN',
          subtotal_minor: tx.amount,
          shipping_minor: 0,
          tax_minor: 0,
          discount_minor: 0,
          total_minor: tx.amount,
          shipping_address: {
            fullName: meta.fullName || '',
            phone: meta.phone || '',
            address: meta.address || '',
          },
          idempotency_key: tx.reference,
        },
        { onConflict: 'idempotency_key' }
      )
      .select('id')
      .single();

    if (orderErr) {
      console.error('Order save failed:', orderErr.message);
      return NextResponse.json({ error: orderErr.message }, { status: 500 });
    }

    if (order?.id && items.length > 0) {
      const rows = items.map((i: { name: string; slug: string; size: string; qty: number; unitPrice: number }) => ({
        order_id: order.id,
        product_name: `${i.name} (${i.size})`,
        sku: i.slug,
        unit_price_minor: i.unitPrice * 100,
        quantity: i.qty,
        line_total_minor: i.unitPrice * i.qty * 100,
      }));
      await supabase.from('order_items').insert(rows);
    }

    if (email) {
      await sendResendEmail({
        to: email,
        subject: `Order Confirmed — ${tx.reference}`,
        html: orderConfirmationHtml({
          orderNumber: tx.reference,
          customerName: meta.fullName || 'Customer',
          totalNaira: tx.amount / 100,
          items,
        }),
      });
    }
  }

  return NextResponse.json({ received: true });
}
