'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { formatNaira } from '@/lib/catalog/products';

type OrderItem = { product_name: string; quantity: number; line_total_minor: number };
type Order = {
  id: string;
  order_number: string;
  email: string;
  status: string;
  total_minor: number;
  shipping_address: { fullName?: string; phone?: string; address?: string };
  order_items?: OrderItem[];
};
type DBProduct = { id: string; name: string; slug: string; price_minor: number; status: string; stock_quantity: number };

const STATUSES = ['paid', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminPage() {
  const [tab, setTab] = useState<'orders' | 'drops'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<DBProduct[]>([]);
  const [name, setName] = useState('');
  const [priceNaira, setPriceNaira] = useState('');
  const [stockQuantity, setStockQuantity] = useState('10');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadAll() {
    setLoading(true);
    setError('');
    try {
      const [oRes, pRes] = await Promise.all([fetch('/api/admin/orders'), fetch('/api/admin/products')]);
      const oData = await oRes.json();
      if (!oRes.ok) {
        setError(oRes.status === 403 ? 'Access denied. Sign in with ayubausenikabiru@gmail.com.' : oData.error);
        setLoading(false);
        return;
      }
      setOrders(oData.orders || []);
      if (pRes.ok) {
        const pData = await pRes.json();
        setProducts(pData.products || []);
      }
    } catch {
      setError('Failed to load workspace.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadAll(); }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch('/api/admin/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  }

  async function createDrop(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch('/api/admin/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, priceNaira: Number(priceNaira), stockQuantity: Number(stockQuantity) }),
    });
    const data = await res.json();
    if (res.ok && data.product) {
      setProducts((prev) => [data.product, ...prev]);
      setName('');
      setPriceNaira('');
      setStockQuantity('10');
    }
  }

  const paidOrders = orders.filter((o) => ['paid', 'processing', 'shipped', 'delivered'].includes(o.status));
  const totalRevenueNaira = paidOrders.reduce((sum, o) => sum + (o.total_minor || 0) / 100, 0);

  return (
    <section className="container-x min-h-[70vh] py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Store Command</p>
          <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-6xl">Admin Workspace</h1>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setTab('orders')} className={`px-4 py-2 font-mono-tech text-[11px] uppercase ${tab === 'orders' ? 'bg-[var(--lime)] font-bold text-black' : 'border border-[var(--line)]'}`}>Orders</button>
          <button onClick={() => setTab('drops')} className={`px-4 py-2 font-mono-tech text-[11px] uppercase ${tab === 'drops' ? 'bg-[var(--lime)] font-bold text-black' : 'border border-[var(--line)]'}`}>Drops ({products.length})</button>
        </div>
      </div>

      {loading && <p className="mt-10 font-mono-tech text-xs uppercase text-[var(--muted)]">Verifying admin session...</p>}
      {!loading && error && (
        <div className="mt-10 max-w-lg border border-[var(--signal)] bg-[var(--surface)] p-8">
          <p className="font-condensed text-3xl text-[var(--signal)] uppercase">Restricted Area</p>
          <p className="mt-3 text-sm text-[var(--muted)]">{error}</p>
          <Link href="/account" className="mt-6 inline-block bg-[var(--lime)] px-6 py-3 font-mono-tech text-[11px] font-bold text-black uppercase">Go To Login →</Link>
        </div>
      )}

      {!loading && !error && tab === 'orders' && (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">Total Revenue</p>
              <p className="font-condensed mt-2 text-4xl text-[var(--lime)]">{formatNaira(totalRevenueNaira)}</p>
            </div>
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">Paid Orders</p>
              <p className="font-condensed mt-2 text-4xl">{paidOrders.length}</p>
            </div>
            <div className="border border-[var(--line)] bg-[var(--surface)] p-6">
              <p className="font-mono-tech text-[10px] uppercase text-[var(--muted)]">All Records</p>
              <p className="font-condensed mt-2 text-4xl">{orders.length}</p>
            </div>
          </div>
          <div className="mt-10 space-y-4">
            {orders.length === 0 ? (
              <div className="border border-[var(--line)] bg-[var(--surface)] p-10 text-center font-mono-tech text-xs uppercase text-[var(--muted)]">No orders yet.</div>
            ) : orders.map((o) => (
              <div key={o.id} className="border border-[var(--line)] bg-[var(--surface)] p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-mono-tech text-xs text-[var(--lime)]">{o.order_number}</p>
                    <p className="mt-1 text-sm font-medium">{o.shipping_address?.fullName || 'Customer'} · <span className="text-[var(--muted)]">{o.email}</span></p>
                    <p className="mt-1 font-mono-tech text-[11px] text-[var(--muted)]">{o.shipping_address?.phone} — {o.shipping_address?.address}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-mono-tech text-lg text-[var(--lime)]">{formatNaira((o.total_minor || 0) / 100)}</p>
                    <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="border border-[var(--line)] bg-[var(--bg)] px-3 py-2 font-mono-tech text-[11px] uppercase">
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {!loading && !error && tab === 'drops' && (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.5fr]">
          <form onSubmit={createDrop} className="h-fit space-y-4 border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="font-mono-tech text-[11px] uppercase text-[var(--lime)]">Add New Drop</p>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="PRODUCT NAME (E.G. CARGO JACKET / 006)" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono-tech text-xs uppercase outline-none" />
            <input required type="number" value={priceNaira} onChange={(e) => setPriceNaira(e.target.value)} placeholder="PRICE IN NAIRA (E.G. 145000)" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono-tech text-xs uppercase outline-none" />
            <input required type="number" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} placeholder="STOCK QUANTITY" className="w-full border border-[var(--line)] bg-[var(--bg)] px-4 py-3 font-mono-tech text-xs uppercase outline-none" />
            <button type="submit" className="w-full bg-[var(--lime)] py-3 font-mono-tech text-xs font-bold text-black uppercase hover:bg-white">Publish Drop →</button>
          </form>

          <div className="space-y-3">
            {products.map((p) => (
              <div key={p.id} className="flex items-center justify-between border border-[var(--line)] bg-[var(--surface)] p-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase">{p.name}</p>
                  <p className="mt-1 font-mono-tech text-[10px] text-[var(--muted)]">STOCK: {p.stock_quantity} · {p.status}</p>
                </div>
                <p className="font-mono-tech text-sm text-[var(--lime)]">{formatNaira(p.price_minor / 100)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
