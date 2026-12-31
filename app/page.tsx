'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Plus, ArrowRight } from 'lucide-react';
import { CATEGORIES, previewProducts, formatNaira } from '@/lib/catalog/products';
import { useCart } from '@/components/cart-provider';

export default function Home() {
  const { addItem } = useCart();

  return (
    <>
      {/* 1. Giant Wordmark Hero */}
      <section className="relative flex min-h-[82vh] flex-col items-center justify-center overflow-hidden border-b border-[var(--line)] bg-[#0f0f0f] px-4 py-12">
        <p className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-condensed text-[clamp(76px,21vw,260px)] leading-none tracking-[-0.02em] text-white/[0.06] uppercase">
          GLORIVEST
        </p>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 h-[360px] w-[280px] sm:h-[440px] sm:w-[340px]"
        >
          <Image
            src="https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=90"
            alt="GLORIVEST Alt Skin 001"
            fill
            unoptimized
            priority
            className="object-cover shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          />
          <Link
            href="/products"
            className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[var(--lime)] px-6 py-3 font-mono-tech text-[11px] font-bold tracking-[0.14em] text-black uppercase transition-transform hover:scale-105"
          >
            Shop Alt Skin →
          </Link>
        </motion.div>

        <div className="container-x relative z-10 mt-10 flex flex-col justify-between gap-4 font-mono-tech text-[10px] tracking-[0.14em] text-[var(--muted)] uppercase sm:flex-row">
          <p className="max-w-xs">Oversized streetwear for versions of you that don&apos;t belong to the default storyline.</p>
          <p className="sm:text-right">EST. 2026<br />Abuja / Worldwide<br />Clothing for alternate selves</p>
        </div>
      </section>

      {/* 2. LATEST SKINS Draggable Horizontal Strip */}
      <section className="border-b border-[var(--line)] py-20">
        <div className="container-x mb-10 flex flex-col items-center text-center">
          <h2 className="font-condensed text-5xl tracking-[0.03em] uppercase sm:text-7xl">Latest Skins</h2>
          <p className="mt-2 font-mono-tech text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">Selected Builds</p>
          <Link href="/products" className="mt-4 self-end font-mono-tech text-[11px] tracking-[0.14em] uppercase hover:text-[var(--lime)]">
            To The Store →
          </Link>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4 md:px-10">
          {previewProducts.map((p) => (
            <div key={p.slug} className="w-[270px] shrink-0 border border-[var(--line)] bg-[var(--surface)] sm:w-[300px]">
              <Link href={`/products/${p.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-black">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  unoptimized
                  className="object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
                />
              </Link>
              <div className="flex items-end justify-between gap-3 p-3.5">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase">{p.name}</p>
                  <p className="mt-1 font-mono-tech text-xs text-[var(--lime)]">{formatNaira(p.price)}</p>
                  <div className="mt-2 flex items-center gap-1.5">
                    {p.colors.map((c) => (
                      <span
                        key={c.name}
                        title={c.name}
                        className="h-2.5 w-2.5 rounded-full border border-white/30"
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => addItem(p, p.sizes[0])}
                  aria-label={`Add ${p.name}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center bg-white text-black transition-colors hover:bg-[var(--lime)]"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-2 px-4">
          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat}
              href={cat === 'New Drop' ? '/products' : `/products?category=${cat}`}
              className="border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono-tech text-[10px] tracking-[0.14em] uppercase hover:border-[var(--lime)] hover:text-[var(--lime)]"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Full-Bleed Brutalist Manifesto */}
      <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-black px-4 py-24 text-center">
        <Image
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1800&q=80"
          alt="GLORIVEST Moods"
          fill
          unoptimized
          className="object-cover opacity-35 grayscale"
        />
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative z-10 max-w-4xl font-condensed text-5xl leading-[0.95] tracking-[0.02em] uppercase sm:text-7xl lg:text-8xl"
        >
          Built to <span className="inline-block border-2 border-[var(--signal)] px-3 text-white">change</span> moods, and worlds without losing its shape.
        </motion.h2>
      </section>

      {/* 4. Signal Orange Marquee */}
      <div className="overflow-hidden bg-[var(--signal)] py-3 text-white">
        <div className="animate-marquee font-condensed text-xl tracking-[0.08em] uppercase sm:text-2xl">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="mx-6 flex items-center gap-4">
              WEAR YOUR VERSION <ArrowRight size={18} /> NO DEFAULT
            </span>
          ))}
        </div>
      </div>

      {/* 5. Asymmetric STORY. Collage */}
      <section id="story" className="container-x py-24">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <h2 className="font-condensed text-6xl uppercase sm:text-8xl">Story.</h2>
            <p className="mt-5 max-w-sm text-xs leading-6 text-[var(--muted)]">
              GLORIVEST started with a simple frustration: fashion left no room for the person wearing it. We built oversized silhouettes designed as armor for self-expression.
            </p>
          </div>
          <p className="max-w-sm text-xs leading-6 text-[var(--muted)] md:ml-auto">
            Experiments with technical fabrics, sharp tailoring, and unconventional cuts became the foundation of our first drop.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {[
            'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=700&q=80',
          ].map((src, i) => (
            <div
              key={src}
              className={`relative aspect-[3/4] overflow-hidden bg-[var(--surface)] ${
                i % 2 === 1 ? 'md:-translate-y-8' : ''
              }`}
            >
              <Image src={src} alt="GLORIVEST Atelier" fill unoptimized className="object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
