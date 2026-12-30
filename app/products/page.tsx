import type {Metadata} from 'next';
import {previewProducts} from '@/lib/catalog/products';
import {ProductCard} from '@/components/product-card';
export const metadata:Metadata={title:'Shop gadgets'};
export default function ProductsPage(){return <section className="container py-14"><p className="eyebrow">The collection</p><h1 className="mt-3 text-4xl font-semibold tracking-[-.06em]">Shop all</h1><p className="mt-3 max-w-lg text-sm leading-6 text-neutral-500">A considered preview of gadgets for work, movement and everyday life.</p><div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4 md:gap-6">{previewProducts.map(p=><ProductCard key={p.slug} product={p}/>)}</div><p className="mt-10 text-xs text-neutral-400">Preview products only. Live catalogue integration is pending.</p></section>}
