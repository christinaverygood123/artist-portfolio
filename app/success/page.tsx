import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Order Confirmed — Christina Xiao' };

export default async function SuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ product_id?: string }>;
}) {
  const { product_id } = await searchParams;

  return (
    <div
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        background: '#FAF9F6',
      }}
    >
      {/* Gold check mark */}
      <div
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          border: '1px solid #C9A84C',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '2.5rem',
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="#C9A84C"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <p
        style={{
          fontFamily: 'var(--font-dm-sans, sans-serif)',
          fontSize: '0.7rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#C9A84C',
          marginBottom: '1rem',
        }}
      >
        Order Confirmed
      </p>

      <h1
        style={{
          fontFamily: 'var(--font-cormorant, serif)',
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          fontWeight: 300,
          color: '#1a1a1a',
          margin: '0 0 1.5rem',
          lineHeight: 1.2,
        }}
      >
        Thank you for your purchase.
      </h1>

      <p
        style={{
          fontFamily: 'var(--font-dm-sans, sans-serif)',
          fontSize: '0.9rem',
          fontWeight: 300,
          color: '#6b6b6b',
          maxWidth: '42ch',
          lineHeight: 1.75,
          marginBottom: '3rem',
        }}
      >
        A confirmation email is on its way. Your work will be carefully packed
        and shipped within 5–10 business days, with a certificate of
        authenticity signed by Christina Xiao.
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        {product_id && (
          <Link
            href={`/works/${product_id}`}
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.75rem',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: '#1a1a1a',
              textDecoration: 'none',
              border: '1px solid #1a1a1a',
              padding: '0.8rem 2rem',
            }}
          >
            View Work
          </Link>
        )}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-dm-sans, sans-serif)',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#6b6b6b',
            textDecoration: 'none',
          }}
        >
          Back to Gallery
        </Link>
      </div>
    </div>
  );
}
