'use client';

import { useState } from 'react';

interface PurchaseButtonProps {
  productId: string;
  price: number;
}

export default function PurchaseButton({ productId, price }: PurchaseButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handlePurchase = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });

      if (!res.ok) throw new Error('Checkout failed');

      const { url } = await res.json();
      window.location.href = url;
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        onClick={handlePurchase}
        disabled={loading}
        className="btn-purchase"
        style={{
          display: 'inline-block',
          padding: '1rem 3rem',
          fontSize: '0.75rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          fontFamily: 'var(--font-dm-sans, sans-serif)',
          cursor: loading ? 'wait' : 'pointer',
          opacity: loading ? 0.6 : 1,
          transition: 'opacity 0.2s ease',
          width: '100%',
          textAlign: 'center',
        }}
      >
        {loading ? 'Redirecting to Stripe…' : `Purchase — $${price.toLocaleString()}`}
      </button>

      {error && (
        <p
          style={{
            fontFamily: 'var(--font-dm-sans, sans-serif)',
            fontSize: '0.75rem',
            color: '#c0392b',
            marginTop: '0.75rem',
          }}
        >
          {error}
        </p>
      )}

      <p
        style={{
          fontFamily: 'var(--font-dm-sans, sans-serif)',
          fontSize: '0.7rem',
          color: '#6b6b6b',
          marginTop: '1rem',
          letterSpacing: '0.03em',
        }}
      >
        Secure payment via Stripe. Ships within 5–10 business days.
        <br />
        Certificate of authenticity included.
      </p>
    </div>
  );
}
