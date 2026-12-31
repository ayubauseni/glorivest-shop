import { NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'ayubausenikabiru@gmail.com').toLowerCase();

async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user || (user.email || '').toLowerCase() !== ADMIN_EMAIL) return null;
  return user;
}

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const db = createSupabaseAdminClient();
  const { data, error } = await db
    .from('products')
    .select('id, name, slug, price_minor, currency, status, stock_quantity, created_at')
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ products: data || [] });
}

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
  const { name, priceNaira, description, stockQuantity } = await req.json();

  if (!name || !priceNaira) {
    return NextResponse.json({ error: 'Name and price (NGN) are required' }, { status: 400 });
  }

  const slug =
    name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') +
    '-' +
    Math.floor(Math.random() * 1000);

  const db = createSupabaseAdminClient();
  const { data, error } = await db
    .from('products')
    .insert({
      name: name.trim(),
      slug,
      description: description || '',
      status: 'active',
      price_minor: Math.round(Number(priceNaira) * 100),
      currency: 'NGN',
      stock_quantity: Number(stockQuantity) || 10,
      is_featured: true,
    })
    .select('id, name, slug, price_minor, status, stock_quantity')
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ product: data });
}
