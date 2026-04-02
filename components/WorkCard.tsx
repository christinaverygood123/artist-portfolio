import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';

interface WorkCardProps {
  product: Product;
  priority?: boolean;
}

export default function WorkCard({ product, priority = false }: WorkCardProps) {
  return (
    <Link
      href={`/works/${product.id}`}
      className="work-card"
      style={{
        display: 'block',
        textDecoration: 'none',
        color: 'inherit',
      }}
    >
      {/* Image wrapper */}
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          aspectRatio: '4/3',
          background: '#e8e4dc',
        }}
      >
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
          className="work-card-img"
          priority={priority}
        />

        {/* Hover overlay */}
        <div
          className="work-card-overlay"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(26,26,26,0.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.75rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: '#FAF9F6',
              border: '1px solid rgba(250,249,246,0.6)',
              padding: '0.6rem 1.5rem',
            }}
          >
            View
          </span>
        </div>
      </div>

      {/* Info */}
      <div style={{ paddingTop: '1rem' }}>
        <p
          style={{
            fontFamily: 'var(--font-dm-sans, sans-serif)',
            fontSize: '0.7rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#C9A84C',
            margin: '0 0 0.3rem',
          }}
        >
          {product.category}
        </p>
        <h3
          style={{
            fontFamily: 'var(--font-cormorant, serif)',
            fontSize: '1.4rem',
            fontWeight: 400,
            color: '#1a1a1a',
            margin: '0 0 0.4rem',
          }}
        >
          {product.name}
        </h3>
        <p
          style={{
            fontFamily: 'var(--font-dm-sans, sans-serif)',
            fontSize: '0.85rem',
            color: '#6b6b6b',
            margin: 0,
          }}
        >
          ${product.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}
