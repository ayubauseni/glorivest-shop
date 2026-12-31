'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { formatNaira } from '@/lib/catalog/products';

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart();

  return (
    <section className="container-x min-h-[60vh] py-14">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">Review Order</p>
      <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-6xl">Your Bag</h1>

      {items.length === 0 ? (
        <div className="mt-10 border border-[var(--line)] bg-[var(--surface)] p-10 text-center">
          <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">Your bag is empty.</p>
          <Link href="/products" className="mt-6 inline-block bg-[var(--lime)] px-6 py-3 font-mono-tech text-[11px] font-bold text-black uppercase">
            Explore Drops →
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <div key={`${item.product.slug}-${item.size}`} className="flex gap-5 border border-[var(--line)] bg-[var(--surface)] p-4">
                <div className="relative h-28 w-24 shrink-0 bg-black">
                  <Image src={item.product.image} alt={item.product.name} fill unoptimized className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-mono-tech text-xs uppercase">{item.product.name}</p>
                      <p className="mt-1 font-mono-tech text-[10px] text-[var(--muted)]">SIZE: {item.size}</p>
                    </div>
                    <button onClick={() => removeItem(item.product.slug, item.size)}>
                      <Trash2 size={15} className="text-[var(--muted)] hover:text-[var(--signal)]" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-[var(--line)]">
                      <button onClick={() => updateQty(item.product.slug, item.size, -1)} className="px-3 py-1"><Minus size={12} /></button>
                      <span className="px-3 font-mono-tech text-xs">{item.qty}</span>
                      <button onClick={() => updateQty(item.product.slug, item.size, 1)} className="px-3 py-1"><Plus size={12} /></button>
                    </div>
                    <p className="font-mono-tech text-sm text-[var(--lime)]">{formatNaira(item.product.price * item.qty)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="h-fit border border-[var(--line)] bg-[var(--surface)] p-6">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] uppercase">Order Summary</p>
            <div className="mt-6 space-y-3 border-b border-[var(--line)] pb-5 font-mono-tech text-xs">
              <div className="flex justify-between"><span className="text-[var(--muted)]">Subtotal</span><span>{formatNaira(subtotal)}</span></div>
              <div className="flex justify-between"><span className="text-[var(--muted)]">Shipping</span><span>Calculated next</span></div>
            </div>
            <div className="mt-5 flex justify-between font-mono-tech text-sm">
              <span>Total</span>
              <span className="text-[var(--lime)]">{formatNaira(subtotal)}</span>
            </div>
            <Link href="/checkout" className="mt-6 block w-full bg-[var(--lime)] py-3.5 text-center font-mono-tech text-xs font-bold tracking-[0.14em] text-black uppercase hover:bg-white">
              Proceed to Checkout →
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
