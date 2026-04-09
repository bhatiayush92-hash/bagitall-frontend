export type ProductStatus = 'AVAILABLE' | 'RESERVED' | 'SOLD';
export type ProductType = 'THRIFT' | 'REKALTURE';

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  status: ProductStatus;
  type: ProductType;
  images: string[];
  createdAt: string;
}

export const products: Product[] = [
  // ── Thrift Collection ──
  {
    id: 't1',
    title: 'Vintage Washed Denim Jacket',
    slug: 'vintage-washed-denim-jacket',
    description: 'An oversized, sun-faded denim jacket from the early 90s. The natural distressing and soft hand-feel make this an everyday layering essential. A true vintage find that gets better with every wear.',
    price: 1899,
    status: 'AVAILABLE',
    type: 'THRIFT',
    images: ['/products/thrift/vintage-denim-jacket.png'],
    createdAt: '2026-03-15',
  },
  {
    id: 't2',
    title: 'Retro Graphic Band Tee',
    slug: 'retro-graphic-band-tee',
    description: 'A perfectly broken-in vintage graphic tee with a faded rock concert print. The cotton has that irreplaceable softness only decades of washing can achieve.',
    price: 799,
    status: 'AVAILABLE',
    type: 'THRIFT',
    images: ['/products/thrift/retro-graphic-tee.png'],
    createdAt: '2026-03-14',
  },
  {
    id: 't3',
    title: 'Heritage Corduroy Trousers',
    slug: 'heritage-corduroy-trousers',
    description: 'Rich camel-toned corduroy trousers with a relaxed fit. The wide wale fabric has developed a beautiful patina, and the construction speaks to an era when clothes were made to last.',
    price: 1299,
    status: 'SOLD',
    type: 'THRIFT',
    images: ['/products/thrift/corduroy-trousers.png'],
    createdAt: '2026-03-12',
  },
  {
    id: 't4',
    title: 'Classic Plaid Flannel Shirt',
    slug: 'classic-plaid-flannel-shirt',
    description: 'A timeless red-and-black buffalo check flannel. Heavyweight cotton that\'s been softened by years of wear. The kind of shirt that becomes a part of your identity.',
    price: 999,
    status: 'AVAILABLE',
    type: 'THRIFT',
    images: ['/products/thrift/plaid-flannel.png'],
    createdAt: '2026-03-10',
  },
  {
    id: 't5',
    title: 'Aged Leather Crossbody Satchel',
    slug: 'aged-leather-crossbody-satchel',
    description: 'A beautifully worn leather satchel with brass hardware that\'s developed a warm patina. Each scratch and mark tells a story. Practical, beautiful, and built for decades more.',
    price: 2499,
    status: 'AVAILABLE',
    type: 'THRIFT',
    images: ['/products/thrift/leather-satchel.png'],
    createdAt: '2026-03-08',
  },
  {
    id: 't6',
    title: 'Aran Cable Knit Sweater',
    slug: 'aran-cable-knit-sweater',
    description: 'A cream cable-knit sweater with intricate stitch patterns. Hand-knitted wool that provides exceptional warmth while looking effortlessly elegant. A treasure from another era.',
    price: 1599,
    status: 'AVAILABLE',
    type: 'THRIFT',
    images: ['/products/thrift/cable-knit-sweater.png'],
    createdAt: '2026-03-06',
  },

  // ── REकलture Collection ──
  {
    id: 'r1',
    title: 'Abstract Flow Painted Jacket',
    slug: 'abstract-flow-painted-jacket',
    description: 'A hand-painted denim jacket transformed into wearable art. Gold, rust, and ivory strokes flow across the fabric in an abstract composition. Each brushstroke is intentional, each piece unrepeatable.',
    price: 4999,
    status: 'AVAILABLE',
    type: 'REKALTURE',
    images: ['/products/rekalture/painted-denim-jacket.png'],
    createdAt: '2026-03-20',
  },
  {
    id: 'r2',
    title: 'Heritage Patchwork Tote',
    slug: 'heritage-patchwork-tote',
    description: 'An artisanal tote bag assembled from salvaged denim, vintage florals, and canvas remnants. Every panel has a different origin, a different story — stitched together into something entirely new.',
    price: 2999,
    status: 'AVAILABLE',
    type: 'REKALTURE',
    images: ['/products/rekalture/patchwork-tote.png'],
    createdAt: '2026-03-18',
  },
  {
    id: 'r3',
    title: 'Narrative Embroidered Vest',
    slug: 'narrative-embroidered-vest',
    description: 'A deconstructed denim vest adorned with hand-embroidered patches, botanical motifs, and artistic cross-stitching in vibrant threads. Part punk, part folklore — entirely one-of-a-kind.',
    price: 3499,
    status: 'SOLD',
    type: 'REKALTURE',
    images: ['/products/rekalture/embroidered-vest.png'],
    createdAt: '2026-03-16',
  },
  {
    id: 'r4',
    title: 'Indigo Mosaic Trousers',
    slug: 'indigo-mosaic-trousers',
    description: 'Wide-leg trousers constructed from seven different shades of salvaged denim. The patchwork creates an indigo gradient effect that\'s architectural in its precision. High fashion from forgotten fabric.',
    price: 3999,
    status: 'AVAILABLE',
    type: 'REKALTURE',
    images: ['/products/rekalture/patchwork-trousers.png'],
    createdAt: '2026-03-14',
  },
];

export function getProductsByType(type: ProductType): Product[] {
  return products.filter(p => p.type === type);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.status === 'AVAILABLE').slice(0, 4);
}
