'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { formatNaira, type Product } from '@/lib/catalog/products';

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/products/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[var(--surface)]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            unoptimized
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute left-3 top-3 bg-[var(--bg)]/90 px-2.5 py-1 text-[9px] tracking-[0.16em] uppercase">
              {product.badge}
            </span>
          )}
        </div>
        <div className="mt-3 flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-medium tracking-wide">{product.name}</p>
            <p className="mt-0.5 text-[11px] text-[var(--muted)]">{product.category}</p>
          </div>
          <p className="whitespace-nowrap text-xs font-medium">{formatNaira(product.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
