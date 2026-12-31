export type ColorSwatch = { name: string; hex: string };

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: 'Outerwear' | 'Trousers' | 'Hoodies' | 'Vests';
  price: number;
  description: string;
  image: string;
  sizes: string[];
  colors: ColorSwatch[];
  badge?: string;
};

export const CATEGORIES = ['New Drop', 'Outerwear', 'Trousers', 'Hoodies', 'Vests'] as const;

export function formatNaira(amount: number) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const previewProducts: Product[] = [
  {
    slug: 'mod-jacket-001',
    code: '001',
    name: 'Mod Jacket / 001',
    category: 'Outerwear',
    price: 185000,
    description: 'Boxy technical shell with taped contrast seams, articulated sleeves, and concealed storm zip.',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Obsidian', hex: '#141414' },
      { name: 'Acid', hex: '#d8ff00' },
      { name: 'Signal', hex: '#ff4d2e' },
      { name: 'Ash', hex: '#6f6f6a' },
    ],
    badge: 'ALT SKIN',
  },
  {
    slug: 'wide-trousers-003',
    code: '003',
    name: 'Wide Trousers / 003',
    category: 'Trousers',
    price: 120000,
    description: 'Oversized parachute-cut cargo trousers with double-knee paneling and adjustable hem toggles.',
    image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?auto=format&fit=crop&w=900&q=85',
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: 'Washed Charcoal', hex: '#3a3a38' },
      { name: 'Graphite', hex: '#1f1f1f' },
    ],
  },
  {
    slug: 'multi-pocket-vest-001',
    code: '001',
    name: 'Multi-Pocket Vest / 001',
    category: 'Vests',
    price: 95000,
    description: 'Heavyweight nylon tactical vest featuring 6 bellows pockets and matte metal D-rings.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=900&q=85',
    sizes: ['S', 'M', 'L'],
    colors: [{ name: 'Matte Black', hex: '#111111' }],
    badge: 'LIMITED',
  },
  {
    slug: 'wide-trousers-002',
    code: '002',
    name: 'Wide Trousers / 002',
    category: 'Trousers',
    price: 115000,
    description: 'Raw-edge pleated wide denim engineered for exaggerated drape and daily wear.',
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85',
    sizes: ['28', '30', '32', '34'],
    colors: [
      { name: 'Slate', hex: '#4f5154' },
      { name: 'Pitch', hex: '#111111' },
    ],
  },
  {
    slug: 'heavy-box-hoodie-004',
    code: '004',
    name: 'Heavy Box Hoodie / 004',
    category: 'Hoodies',
    price: 98000,
    description: '520gsm French terry drop-shoulder hoodie with double-lined hood and raw seam detailing.',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=900&q=85',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Washed Black', hex: '#232323' },
      { name: 'Bone', hex: '#dcdad2' },
    ],
  },
  {
    slug: 'shell-anorak-005',
    code: '005',
    name: 'Shell Anorak / 005',
    category: 'Outerwear',
    price: 165000,
    description: 'Water-repellent half-zip technical anorak built for unpredictable movement.',
    image: 'https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=900&q=85',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Onyx', hex: '#151515' },
      { name: 'Olive', hex: '#4d5244' },
    ],
  },
];

export function getPreviewProduct(slug: string) {
  return previewProducts.find((p) => p.slug === slug);
}
