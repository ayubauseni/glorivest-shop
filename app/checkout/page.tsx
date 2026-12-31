'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/components/cart-provider';
import { formatNaira } from '@/lib/catalog/products';

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handlePay(e: React.FormEvent) {
    e.preventDefault();
    if (items.length === 0) return;

    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/paystack/initialize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          address,
          items: items.map((i) => ({ slug: i.product.slug, size: i.size, qty: i.qty })),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.authorization_url) {
        setError(data.error || 'Could not start payment');
        setLoading(false);
        return;
      }

      window.location.href = data.authorization_url;
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  return (
    <section className="container-x min-h-[60vh] py-14">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Secure Dispatch · Paystack</p>
      <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-6xl">Checkout</h1>

      {items.length === 0 ? (
        <div className="mt-10 border border-[var(--line)] bg-[var(--surface)] p-10 text-center">
          <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">Your bag is empty.</p>
          <Link href="/products" className="mt-6 inline-block bg-[var(--lime)] px-6 py-3 font-mono-tech text-[11px] font-bold text-black uppercase">
            Shop Drops →
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePay} className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="space-y-4 border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="font-mono-tech text-[11px] uppercase">Delivery Details</p>
            <input required value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="FULL NAME" className="w-full border border-[var(--line)] bg-[#0f0f0f] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="EMAIL ADDRESS" className="w-full border border-[var(--line)] bg-[#0f0f0f] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
            <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="PHONE (WHATSAPP)" className="w-full border border-[var(--line)] bg-[#0f0f0f] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
            <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="DELIVERY ADDRESS & CITY (E.G. WUSE II, ABUJA)" className="w-full border border-[var(--line)] bg-[#0f0f0f] px-4 py-3 font-mono-tech text-xs uppercase outline-none focus:border-[var(--lime)]" />
            {error && <p className="font-mono-tech text-xs text-[var(--signal)]">{error}</p>}
          </div>

          <div className="h-fit border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="font-mono-tech text-[11px] uppercase">Summary ({items.length} items)</p>
            <div className="mt-5 flex justify-between border-t border-[var(--line)] pt-5 font-mono-tech text-sm">
              <span>Total</span>
              <span className="text-[var(--lime)]">{formatNaira(subtotal)}</span>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full bg-[var(--lime)] py-3.5 font-mono-tech text-xs font-bold tracking-[0.14em] text-black uppercase hover:bg-white disabled:opacity-50"
            >
              {loading ? 'Redirecting to Paystack...' : `Pay ${formatNaira(subtotal)} →`}
            </button>
            <p className="mt-3 text-center font-mono-tech text-[10px] text-[var(--muted)] uppercase">
              Secured by Paystack (Card · Bank Transfer · USSD)
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
