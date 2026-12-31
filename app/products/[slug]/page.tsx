'use client';
import Image from 'next/image';
import Link from 'next/link';
import { use, useState } from 'react';
import { notFound } from 'next/navigation';
import { getPreviewProduct, formatNaira } from '@/lib/catalog/products';
import { useCart } from '@/components/cart-provider';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getPreviewProduct(slug);
  const [size, setSize] = useState(product?.sizes[0] || '');
  const [color, setColor] = useState(product?.colors[0]?.name || '');
  const { addItem } = useCart();

  if (!product) notFound();

  return (
    <section className="container-x py-12 md:py-16">
      <Link href="/products" className="font-mono-tech text-[11px] uppercase text-[var(--muted)] hover:text-[var(--lime)]">
        ← Back to Store
      </Link>

      <div className="mt-6 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden border border-[var(--line)] bg-[var(--surface)]">
          <Image src={product.image} alt={product.name} fill unoptimized className="object-cover" />
          {product.badge && (
            <span className="absolute left-4 top-4 bg-[var(--lime)] px-3 py-1 font-mono-tech text-[10px] font-bold text-black uppercase">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-mono-tech text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
            {product.category} / BUILD {product.code}
          </p>
          <h1 className="font-condensed mt-2 text-5xl uppercase sm:text-6xl">{product.name}</h1>
          <p className="mt-4 font-mono-tech text-2xl text-[var(--lime)]">{formatNaira(product.price)}</p>
          <p className="mt-6 max-w-md text-sm leading-7 text-[var(--muted)]">{product.description}</p>

          <div className="mt-8">
            <p className="mb-2 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--muted)] uppercase">
              Colorway: <span className="text-white">{color}</span>
            </p>
            <div className="flex gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setColor(c.name)}
                  title={c.name}
                  className={`h-7 w-7 rounded-full border-2 ${color === c.name ? 'border-[var(--lime)]' : 'border-white/20'}`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="mb-2 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--muted)] uppercase">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`min-w-[52px] border px-4 py-2.5 font-mono-tech text-xs transition-colors ${
                    size === s
                      ? 'border-[var(--lime)] bg-[var(--lime)] font-bold text-black'
                      : 'border-[var(--line)] hover:border-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => addItem(product, size)}
            className="mt-8 w-full max-w-sm bg-[var(--lime)] py-4 font-mono-tech text-xs font-bold tracking-[0.16em] text-black uppercase transition-colors hover:bg-white"
          >
            Add To Bag — {formatNaira(product.price)}
          </button>
          <p className="mt-4 font-mono-tech text-[10px] uppercase text-[var(--muted)]">
            Abuja &amp; Lagos dispatch within 24–48h · Worldwide delivery available
          </p>
        </div>
      </div>
    </section>
  );
}
