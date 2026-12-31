import { NextResponse } from 'next/server';
import { getPreviewProduct } from '@/lib/catalog/products';

type IncomingItem = { slug: string; size: string; qty: number };

export async function POST(req: Request) {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json({ error: 'PAYSTACK_SECRET_KEY is not set' }, { status: 500 });
  }

  try {
    const body = await req.json();
    const { email, fullName, phone, address, items } = body as {
      email: string;
      fullName: string;
      phone: string;
      address: string;
      items: IncomingItem[];
    };

    if (!email || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Email and cart items are required' }, { status: 400 });
    }

    // Recompute total on the server — NEVER trust browser prices
    let totalNaira = 0;
    const verifiedItems: { slug: string; name: string; size: string; qty: number; unitPrice: number }[] = [];

    for (const item of items) {
      const product = getPreviewProduct(item.slug);
      const qty = Number(item.qty);
      if (!product || !Number.isInteger(qty) || qty <= 0) {
        return NextResponse.json({ error: `Invalid item: ${item.slug}` }, { status: 400 });
      }
      totalNaira += product.price * qty;
      verifiedItems.push({
        slug: product.slug,
        name: product.name,
        size: item.size,
        qty,
        unitPrice: product.price,
      });
    }

    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3001';
    const reference = `GV-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    const res = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: totalNaira * 100, // Paystack expects amount in kobo
        currency: 'NGN',
        reference,
        callback_url: `${origin}/checkout/success`,
        metadata: { fullName, phone, address, items: verifiedItems },
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.status) {
      return NextResponse.json({ error: data.message || 'Paystack initialization failed' }, { status: 502 });
    }

    return NextResponse.json({
      authorization_url: data.data.authorization_url,
      reference: data.data.reference,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Unable to initialize payment' }, { status: 500 });
  }
}
