export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  imageUrl: string;
  dimensions: string;
  year: number;
  artistStatement: string;
}

export const products: Product[] = [
  {
    id: '0',
    name: 'Original Signature',
    category: 'Artist Signature',
    price: 1,
    description: 'A hand-signed certificate bearing the original ink signature of Christina Xiao. Issued on 300gsm acid-free cotton rag paper, suitable for framing.',
    artistStatement:
      'The signature is the smallest complete work. Everything I have ever made is contained in it — the pressure of the pen, the hesitation before the first stroke, the release at the end.',
    imageUrl: '/signature.svg',
    dimensions: '21 × 15 cm',
    year: 2025,
  },
  {
    id: '1',
    name: 'Liminal Drift',
    category: 'Oil on Canvas',
    price: 4800,
    description: 'A contemplative exploration of threshold states — the space between waking and dreaming, presence and absence.',
    artistStatement:
      'Painted over six weeks with slow, deliberate strokes that layer time itself into the surface. Each glaze records a moment of doubt, a revision, a surrender. The painting knows more than I do.',
    imageUrl: 'https://picsum.photos/seed/art1/1200/800',
    dimensions: '120 × 90 cm',
    year: 2024,
  },
  {
    id: '2',
    name: 'Solstice Equation',
    category: 'Mixed Media',
    price: 3200,
    description: 'Light negotiated with shadow across a fragmented geometric plane, invoking the precision of celestial mechanics.',
    artistStatement:
      'I spent three months photographing the winter solstice from the same window. This work is the residue — not the photographs themselves, but what the light left behind on my retinas.',
    imageUrl: 'https://picsum.photos/seed/art2/1200/800',
    dimensions: '80 × 80 cm',
    year: 2024,
  },
  {
    id: '3',
    name: 'Cartography of Grief',
    category: 'Watercolor & Ink',
    price: 2600,
    description: 'A tender, unflinching portrait of loss mapped as terrain — contour lines charting the topography of the bereaved.',
    artistStatement:
      'Grief does not announce itself. It reshapes the landscape of familiar rooms. I drew this series at my mother\'s kitchen table, six months after she was gone.',
    imageUrl: 'https://picsum.photos/seed/art3/1200/800',
    dimensions: '60 × 90 cm',
    year: 2023,
  },
  {
    id: '4',
    name: 'Frequency',
    category: 'Acrylic on Linen',
    price: 5500,
    description: 'Pure chromatic vibration rendered in vertical bands that shift subtly from warm to cool, demanding extended looking.',
    artistStatement:
      'Color is not decorative. It is physiological. Standing before this work, your nervous system responds before your mind does. That gap — between sensation and meaning — is the painting\'s subject.',
    imageUrl: 'https://picsum.photos/seed/art4/1200/800',
    dimensions: '150 × 100 cm',
    year: 2024,
  },
  {
    id: '5',
    name: 'Negative Space Portrait',
    category: 'Charcoal on Paper',
    price: 1900,
    description: 'A figure rendered entirely through absence — the background describes what the foreground refuses to declare.',
    artistStatement:
      'I was interested in what portraiture withholds. The most honest likeness I have ever made was one where I drew everything except the subject.',
    imageUrl: 'https://picsum.photos/seed/art5/1200/800',
    dimensions: '70 × 100 cm',
    year: 2023,
  },
  {
    id: '6',
    name: 'Afterimage',
    category: 'Oil on Panel',
    price: 6200,
    description: 'The persistence of vision made permanent — what remains when you close your eyes after looking at something luminous.',
    artistStatement:
      'Close your eyes after looking at the sun and you will see it for thirty seconds more. I wanted to paint that thirty seconds. The residue of brightness. Memory\'s last photograph.',
    imageUrl: 'https://picsum.photos/seed/art6/1200/800',
    dimensions: '100 × 140 cm',
    year: 2025,
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
