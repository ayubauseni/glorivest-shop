'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import type { Product } from '@/lib/catalog/products';

export type CartItem = { product: Product; size: string; qty: number };

type CartCtx = {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (v: boolean) => void;
  addItem: (product: Product, size: string) => void;
  removeItem: (slug: string, size: string) => void;
  updateQty: (slug: string, size: string, delta: number) => void;
  subtotal: number;
  count: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('glorivest_bag');
      if (saved) setItems(JSON.parse(saved));
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('glorivest_bag', JSON.stringify(items));
    } catch {}
  }, [items]);

  const addItem = (product: Product, size: string) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.slug === product.slug && i.size === size);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { product, size, qty: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (slug: string, size: string) =>
    setItems((prev) => prev.filter((i) => !(i.product.slug === slug && i.size === size)));

  const updateQty = (slug: string, size: string, delta: number) =>
    setItems((prev) =>
      prev
        .map((i) =>
          i.product.slug === slug && i.size === size ? { ...i, qty: i.qty + delta } : i
        )
        .filter((i) => i.qty > 0)
    );

  const subtotal = items.reduce((s, i) => s + i.product.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider value={{ items, isOpen, setIsOpen, addItem, removeItem, updateQty, subtotal, count }}>
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useCart must be used inside CartProvider');
  return c;
}
