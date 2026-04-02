import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products, getProductById } from '@/lib/products';
import PurchaseButton from '@/components/PurchaseButton';

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: 'Work Not Found' };
  return {
    title: `${product.name} — Christina Xiao`,
    description: product.description,
  };
}

export default async function WorkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  return (
    <div style={{ paddingTop: '72px', minHeight: '100vh' }}>
      {/* Back link */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem 2rem 0' }}>
        <Link
          href="/#works"
          style={{
            fontFamily: 'var(--font-dm-sans, sans-serif)',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#6b6b6b',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'color 0.25s ease',
          }}
        >
          <span style={{ fontSize: '1rem' }}>&#8592;</span> All Works
        </Link>
      </div>

      {/* Main content */}
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '3rem 2rem 8rem',
          display: 'grid',
          gridTemplateColumns: '3fr 2fr',
          gap: '5rem',
          alignItems: 'start',
        }}
        className="work-detail-grid"
      >
        {/* Left: image */}
        <div
          style={{
            position: 'relative',
            aspectRatio: '4/3',
            background: '#e8e4dc',
            overflow: 'hidden',
          }}
        >
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
            style={{ objectFit: 'cover' }}
          />
        </div>

        {/* Right: details */}
        <div style={{ paddingTop: '1rem' }}>
          {/* Category */}
          <p
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.7rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: '#C9A84C',
              margin: '0 0 0.75rem',
            }}
          >
            {product.category} &mdash; {product.year}
          </p>

          {/* Name */}
          <h1
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: 'clamp(2.5rem, 4vw, 4rem)',
              fontWeight: 400,
              lineHeight: 1.1,
              color: '#1a1a1a',
              margin: '0 0 2rem',
            }}
          >
            {product.name}
          </h1>

          {/* Divider */}
          <div
            style={{
              width: '40px',
              height: '1px',
              background: '#C9A84C',
              marginBottom: '2rem',
            }}
          />

          {/* Artist statement */}
          <p
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: '1.15rem',
              fontStyle: 'italic',
              fontWeight: 300,
              lineHeight: 1.75,
              color: '#1a1a1a',
              margin: '0 0 1.5rem',
            }}
          >
            &ldquo;{product.artistStatement}&rdquo;
          </p>

          <p
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.85rem',
              fontWeight: 300,
              lineHeight: 1.7,
              color: '#6b6b6b',
              margin: '0 0 2.5rem',
            }}
          >
            {product.description}
          </p>

          {/* Specs */}
          <div
            style={{
              borderTop: '1px solid #e8e4dc',
              borderBottom: '1px solid #e8e4dc',
              padding: '1.5rem 0',
              marginBottom: '2.5rem',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1rem',
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#6b6b6b',
                  margin: '0 0 0.25rem',
                }}
              >
                Dimensions
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant, serif)',
                  fontSize: '1.1rem',
                  color: '#1a1a1a',
                  margin: 0,
                }}
              >
                {product.dimensions}
              </p>
            </div>
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: '#6b6b6b',
                  margin: '0 0 0.25rem',
                }}
              >
                Medium
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant, serif)',
                  fontSize: '1.1rem',
                  color: '#1a1a1a',
                  margin: 0,
                }}
              >
                {product.category}
              </p>
            </div>
          </div>

          {/* Price */}
          <p
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: '2rem',
              fontWeight: 400,
              color: '#1a1a1a',
              margin: '0 0 2rem',
            }}
          >
            ${product.price.toLocaleString()}
            <span
              style={{
                fontFamily: 'var(--font-dm-sans, sans-serif)',
                fontSize: '0.75rem',
                color: '#6b6b6b',
                marginLeft: '0.5rem',
                fontWeight: 300,
              }}
            >
              USD
            </span>
          </p>

          {/* Purchase button */}
          <PurchaseButton productId={product.id} price={product.price} />
        </div>
      </div>

      {/* Related works */}
      <div
        style={{
          borderTop: '1px solid #e8e4dc',
          padding: '5rem 2rem',
        }}
      >
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <h2
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              fontWeight: 400,
              color: '#1a1a1a',
              marginBottom: '2.5rem',
            }}
          >
            You may also like
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
            }}
            className="related-grid"
          >
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/works/${p.id}`}
                  className="work-card"
                  style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
                >
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '4/3',
                      overflow: 'hidden',
                      background: '#e8e4dc',
                    }}
                  >
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      sizes="33vw"
                      style={{ objectFit: 'cover' }}
                      className="work-card-img"
                    />
                    <div className="work-card-overlay" style={{ position: 'absolute', inset: 0, background: 'rgba(26,26,26,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#FAF9F6', border: '1px solid rgba(250,249,246,0.6)', padding: '0.5rem 1.2rem' }}>View</span>
                    </div>
                  </div>
                  <div style={{ paddingTop: '0.75rem' }}>
                    <p style={{ fontFamily: 'var(--font-dm-sans)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#C9A84C', margin: '0 0 0.25rem' }}>{p.category}</p>
                    <h3 style={{ fontFamily: 'var(--font-cormorant)', fontSize: '1.25rem', fontWeight: 400, color: '#1a1a1a', margin: 0 }}>{p.name}</h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .work-detail-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .related-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 560px) {
          .related-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
