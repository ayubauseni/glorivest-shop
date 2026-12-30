export type Product = { slug:string; name:string; category:string; price:number; currency:string; description:string; image:string; badge?:string };
// Editorial preview data only. Replace with Supabase-backed catalogue before accepting orders.
export const previewProducts:Product[] = [
 {slug:'studio-wireless-headphones',name:'Studio Wireless Headphones',category:'Audio',price:189,currency:'USD',description:'Immersive sound, considered comfort and a clean everyday silhouette.',image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e'},
 {slug:'precision-smartwatch',name:'Precision Smartwatch',category:'Wearables',price:249,currency:'USD',description:'A refined companion for movement, focus and everyday life.',image:'https://images.unsplash.com/photo-1523275335684-37898b6baf30'},
 {slug:'everyday-wireless-earbuds',name:'Everyday Wireless Earbuds',category:'Audio',price:129,currency:'USD',description:'Compact wireless audio designed to go wherever you do.',image:'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1'},
 {slug:'portable-power-bank',name:'Portable Power Bank',category:'Accessories',price:79,currency:'USD',description:'Reliable power in a compact, travel-ready form.',image:'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5'}
];
export function getPreviewProduct(slug:string){return previewProducts.find(p=>p.slug===slug)}
