'use client';
import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Plus } from 'lucide-react';
import { CATEGORIES, previewProducts, formatNaira } from '@/lib/catalog/products';
import { useCart } from '@/components/cart-provider';

function ProductsContent() {
  const params = useSearchParams();
  const initialCat = params.get('category') || 'New Drop';
  const [category, setCategory] = useState(initialCat);
  const [q, setQ] = useState('');
  const { addItem } = useCart();

  const filtered = useMemo(() => {
    return previewProducts.filter((p) => {
      const matchCat = category === 'New Drop' || p.category.toLowerCase() === category.toLowerCase();
      const matchQ =
        !q.trim() ||
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase());
      return matchCat && matchQ;
    });
  }, [category, q]);

  return (
    <section className="container-x py-14">
      <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--lime)] uppercase">
        ALT SKIN / 001
      </p>
      <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-7xl">All Builds</h1>

      <div className="mt-8 flex flex-col justify-between gap-4 border-y border-[var(--line)] py-4 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase transition-colors ${
                category.toLowerCase() === cat.toLowerCase()
                  ? 'bg-[var(--lime)] font-bold text-black'
                  : 'border border-[var(--line)] text-[var(--muted)] hover:border-white hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 border border-[var(--line)] bg-[var(--surface)] px-3 py-2">
          <Search size={14} className="text-[var(--muted)]" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="FILTER SKINS..."
            className="w-full bg-transparent font-mono-tech text-[11px] uppercase outline-none placeholder:text-[var(--muted)] md:w-48"
          />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((p) => (
          <div key={p.slug} className="border border-[var(--line)] bg-[var(--surface)]">
            <Link href={`/products/${p.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-black">
              <Image
                src={p.image}
                alt={p.name}
                fill
                unoptimized
                className="object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
              />
              {p.badge && (
                <span className="absolute left-2.5 top-2.5 bg-[var(--lime)] px-2 py-0.5 font-mono-tech text-[9px] font-bold text-black uppercase">
                  {p.badge}
                </span>
              )}
            </Link>
            <div className="flex items-end justify-between gap-2 p-3.5">
              <div>
                <p className="font-mono-tech text-[11px] uppercase">{p.name}</p>
                <p className="mt-1 font-mono-tech text-xs text-[var(--lime)]">{formatNaira(p.price)}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  {p.colors.map((c) => (
                    <span key={c.name} title={c.name} className="h-2.5 w-2.5 rounded-full border border-white/30" style={{ backgroundColor: c.hex }} />
                  ))}
                </div>
              </div>
              <button
                onClick={() => addItem(p, p.sizes[0])}
                aria-label={`Add ${p.name}`}
                className="flex h-8 w-8 shrink-0 items-center justify-center bg-white text-black transition-colors hover:bg-[var(--lime)]"
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="py-20 text-center font-mono-tech text-xs uppercase text-[var(--muted)]">
          No skins matched your filter.
        </p>
      )}
    </section>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="container-x py-20 font-mono-tech text-xs uppercase">Loading...</div>}>
      <ProductsContent />
    </Suspense>
  );
}
