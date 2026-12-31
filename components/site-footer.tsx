'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  return (
    <footer className="border-t border-[var(--line)] bg-[#0c0c0c] py-16">
      <div className="container-x grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="font-condensed text-3xl tracking-[0.06em] uppercase">GLORIVEST</p>
          <p className="mt-2 font-mono-tech text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">
            Wear your version. No default.
          </p>
          <p className="mt-8 font-mono-tech text-[10px] tracking-[0.16em] uppercase">Join Our Signals</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.trim()) { setJoined(true); setEmail(''); }
            }}
            className="mt-3 flex max-w-xs border border-[var(--line)] bg-[var(--surface)]"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={joined ? 'SIGNAL RECEIVED' : 'Your email'}
              className="w-full bg-transparent px-3 py-2.5 font-mono-tech text-xs outline-none placeholder:text-[var(--muted)]"
            />
            <button type="submit" className="bg-white px-3 text-black hover:bg-[var(--lime)] transition-colors">
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
        <div>
          <p className="mb-4 font-mono-tech text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">Shop</p>
          <div className="flex flex-col gap-2.5 text-xs text-[var(--muted)]">
            <Link href="/products" className="hover:text-white">New Drop</Link>
            <Link href="/products" className="hover:text-white">All Products</Link>
            <Link href="/products?category=Outerwear" className="hover:text-white">Outerwear</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 font-mono-tech text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">Help</p>
          <div className="flex flex-col gap-2.5 text-xs text-[var(--muted)]">
            <Link href="/products" className="hover:text-white">Shipping</Link>
            <Link href="/products" className="hover:text-white">Returns</Link>
            <Link href="/products" className="hover:text-white">Size Guide</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 font-mono-tech text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase">Social</p>
          <div className="flex flex-col gap-2.5 text-xs text-[var(--muted)]">
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">TikTok</a>
            <a href="#" className="hover:text-white">X / Twitter</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
