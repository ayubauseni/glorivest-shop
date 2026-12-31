'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search, UserRound, Menu, X, Plus, Minus, Trash2, Sun, Moon } from 'lucide-react';
import { CATEGORIES, previewProducts, formatNaira } from '@/lib/catalog/products';
import { useCart } from './cart-provider';
import { useTheme } from './theme-provider';

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { items, count, subtotal, isOpen, setIsOpen, updateQty, removeItem } = useCart();
  const { theme, toggleTheme } = useTheme();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return previewProducts.slice(0, 4);
    return previewProducts.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <div className="border-b border-[var(--line)] bg-[var(--surface)] py-2 font-mono-tech text-[10px] tracking-[0.16em] text-[var(--muted)] uppercase">
        <div className="container-x flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
            ALT SKIN / 001 — AVAILABLE NOW
          </span>
          <span className="hidden sm:inline">NATIONWIDE NG &amp; WORLDWIDE SHIPPING</span>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(true)} className="md:hidden" aria-label="Menu">
              <Menu size={20} />
            </button>
            <Link href="/" className="font-condensed text-2xl tracking-[0.06em] uppercase">
              GV<span className="text-[var(--lime)]">.</span>
            </Link>
          </div>

          <nav className="hidden items-center gap-7 font-mono-tech text-[11px] tracking-[0.14em] uppercase md:flex">
            <Link href="/products" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">Shop</Link>
            <Link href="/products?category=Outerwear" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">New Drop</Link>
            <Link href="/#story" className="text-[var(--muted)] hover:text-[var(--ink)] transition-colors">Story</Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark or light mode"
              className="border border-[var(--line)] p-1.5 transition-colors hover:border-[var(--lime)] hover:text-[var(--lime)]"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 bg-[var(--ink)] px-3 py-1.5 text-[11px] text-[var(--bg)] transition-colors hover:bg-[var(--lime)] hover:text-black sm:w-40"
            >
              <Search size={14} />
              <span className="hidden sm:inline font-mono-tech uppercase tracking-wider">Search</span>
            </button>
            <Link href="/account" aria-label="Account" className="border border-[var(--line)] p-1.5 hover:border-[var(--ink)]">
              <UserRound size={16} />
            </Link>
            <button
              onClick={() => setIsOpen(true)}
              className="border border-[var(--line)] px-3 py-1.5 font-mono-tech text-[11px] tracking-wider uppercase hover:border-[var(--lime)] hover:text-[var(--lime)]"
            >
              BAG ({count})
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/70"
            />
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[80vw] max-w-xs flex-col border-r border-[var(--line)] bg-[var(--bg)] p-6"
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <span className="font-condensed text-2xl tracking-wider">GLORIVEST</span>
                <button onClick={() => setMobileOpen(false)}><X size={20} /></button>
              </div>
              <nav className="mt-8 flex flex-col gap-5 font-condensed text-3xl uppercase tracking-wide">
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat}
                    onClick={() => setMobileOpen(false)}
                    href={cat === 'New Drop' ? '/products' : `/products?category=${cat}`}
                    className="hover:text-[var(--lime)]"
                  >
                    {cat}
                  </Link>
                ))}
                <Link onClick={() => setMobileOpen(false)} href="/account" className="text-[var(--muted)] hover:text-[var(--ink)]">
                  Account
                </Link>
                <Link onClick={() => setMobileOpen(false)} href="/#story" className="text-[var(--muted)] hover:text-[var(--ink)]">
                  Story
                </Link>
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Live Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[var(--bg)]/95 p-6 backdrop-blur-md"
          >
            <div className="container-x pt-6">
              <div className="flex items-center gap-4 border-b border-[var(--lime)] pb-4">
                <Search size={20} className="text-[var(--lime)]" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH JACKETS, TROUSERS, VESTS..."
                  className="w-full bg-transparent font-mono-tech text-sm uppercase tracking-wider text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                />
                <button onClick={() => { setSearchOpen(false); setQuery(''); }}>
                  <X size={22} />
                </button>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
                {results.map((p) => (
                  <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setSearchOpen(false)} className="group border border-[var(--line)] bg-[var(--surface)] p-2">
                    <div className="relative aspect-[3/4] overflow-hidden bg-black">
                      <Image src={p.image} alt={p.name} fill unoptimized className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" />
                    </div>
                    <p className="mt-2 font-mono-tech text-[11px] uppercase">{p.name}</p>
                    <p className="mt-0.5 font-mono-tech text-[11px] text-[var(--lime)]">{formatNaira(p.price)}</p>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bag Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 bg-black/70"
            />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[var(--line)] bg-[var(--bg)] p-6"
            >
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
                <p className="font-mono-tech text-xs tracking-[0.16em] uppercase">Your Bag ({count})</p>
                <button onClick={() => setIsOpen(false)}><X size={20} /></button>
              </div>
              <div className="flex-1 overflow-y-auto py-6">
                {items.length === 0 ? (
                  <p className="font-mono-tech text-xs uppercase text-[var(--muted)]">Bag is empty.</p>
                ) : (
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div key={`${item.product.slug}-${item.size}`} className="flex gap-4 border border-[var(--line)] bg-[var(--surface)] p-3">
                        <div className="relative h-20 w-16 shrink-0 bg-black">
                          <Image src={item.product.image} alt={item.product.name} fill unoptimized className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex justify-between gap-2">
                            <div>
                              <p className="font-mono-tech text-[11px] uppercase">{item.product.name}</p>
                              <p className="font-mono-tech text-[10px] text-[var(--muted)]">SIZE: {item.size}</p>
                            </div>
                            <button onClick={() => removeItem(item.product.slug, item.size)}><Trash2 size={14} className="text-[var(--muted)] hover:text-[var(--signal)]" /></button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center border border-[var(--line)]">
                              <button onClick={() => updateQty(item.product.slug, item.size, -1)} className="px-2 py-0.5"><Minus size={12} /></button>
                              <span className="px-2.5 font-mono-tech text-[11px]">{item.qty}</span>
                              <button onClick={() => updateQty(item.product.slug, item.size, 1)} className="px-2 py-0.5"><Plus size={12} /></button>
                            </div>
                            <p className="font-mono-tech text-[11px] text-[var(--lime)]">{formatNaira(item.product.price * item.qty)}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="border-t border-[var(--line)] pt-4">
                <div className="mb-4 flex justify-between font-mono-tech text-xs uppercase">
                  <span className="text-[var(--muted)]">Subtotal</span>
                  <span className="text-[var(--lime)]">{formatNaira(subtotal)}</span>
                </div>
                <Link href="/cart" onClick={() => setIsOpen(false)} className="block w-full bg-[var(--lime)] py-3.5 text-center font-mono-tech text-xs font-bold tracking-[0.14em] text-black uppercase hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors">
                  Checkout →
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
