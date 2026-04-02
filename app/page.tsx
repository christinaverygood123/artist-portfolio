import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import WorkCard from '@/components/WorkCard';
import { products } from '@/lib/products';

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─────────────────────────────────────── */}
      <section
        style={{
          minHeight: '100svh',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          overflow: 'hidden',
        }}
        className="hero-grid"
      >
        {/* Left: text */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            padding: '8rem 3rem 5rem',
            position: 'relative',
            zIndex: 1,
          }}
          className="hero-left"
        >
          {/* Giant name */}
          <div style={{ overflow: 'hidden' }}>
            <h1
              style={{
                fontFamily: 'var(--font-cormorant, serif)',
                fontSize: 'clamp(4rem, 9vw, 10rem)',
                fontWeight: 300,
                lineHeight: 0.9,
                letterSpacing: '-0.02em',
                color: '#1a1a1a',
                margin: '0 0 2.5rem',
              }}
            >
              Christina
              <br />
              <em style={{ color: '#C9A84C', fontStyle: 'italic' }}>Xiao</em>
            </h1>
          </div>

          {/* Slogan */}
          <p
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.85rem',
              fontWeight: 300,
              letterSpacing: '0.08em',
              color: '#6b6b6b',
              maxWidth: '28ch',
              lineHeight: 1.7,
              margin: '0 0 4rem',
            }}
          >
            Paintings that remember what language forgets.
          </p>

          {/* Scroll indicator */}
          <a
            href="#works"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: '0.5rem',
              textDecoration: 'none',
            }}
            aria-label="Scroll to works"
          >
            <span
              style={{
                fontFamily: 'var(--font-dm-sans, sans-serif)',
                fontSize: '0.65rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#6b6b6b',
              }}
            >
              Scroll
            </span>
            <span
              className="animate-float"
              style={{
                display: 'block',
                width: '1px',
                height: '48px',
                background: 'linear-gradient(to bottom, #C9A84C, transparent)',
              }}
            />
          </a>
        </div>

        {/* Right: hero image */}
        <div
          style={{ position: 'relative', overflow: 'hidden' }}
          className="hero-right"
        >
          <Image
            src="https://picsum.photos/seed/hero/1200/800"
            alt="Featured artwork by Christina Xiao"
            fill
            priority
            sizes="50vw"
            style={{ objectFit: 'cover' }}
          />
          {/* Subtle gradient overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to right, rgba(250,249,246,0.15), transparent)',
            }}
          />
        </div>
      </section>

      {/* ─── Selected Works ───────────────────────────── */}
      <section id="works" style={{ padding: '8rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>

          {/* Section header */}
          <FadeIn>
            <div style={{ marginBottom: '5rem', position: 'relative' }}>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant, serif)',
                  fontSize: 'clamp(5rem, 12vw, 14rem)',
                  fontWeight: 300,
                  color: 'rgba(26,26,26,0.05)',
                  lineHeight: 1,
                  letterSpacing: '-0.02em',
                  margin: 0,
                  userSelect: 'none',
                  whiteSpace: 'nowrap',
                }}
                aria-hidden="true"
              >
                Works
              </p>
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  left: 0,
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-dm-sans, sans-serif)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#C9A84C',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}
                >
                  Portfolio
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--font-cormorant, serif)',
                    fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                    fontWeight: 400,
                    color: '#1a1a1a',
                    margin: 0,
                    letterSpacing: '0.02em',
                  }}
                >
                  Selected Works
                </h2>
              </div>
            </div>
          </FadeIn>

          {/* Row 1: asymmetric — large + small */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '2fr 1fr',
              gap: '1.5rem',
              marginBottom: '1.5rem',
            }}
            className="works-row-1"
          >
            <FadeIn delay={0}>
              <WorkCard product={products[0]} priority />
            </FadeIn>
            <FadeIn delay={100}>
              <WorkCard product={products[1]} />
            </FadeIn>
          </div>

          {/* Row 2: three equal */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.5rem',
              marginBottom: '1.5rem',
            }}
            className="works-row-2"
          >
            {products.slice(2, 5).map((p, i) => (
              <FadeIn key={p.id} delay={i * 80}>
                <WorkCard product={p} />
              </FadeIn>
            ))}
          </div>

          {/* Row 3: full-width featured */}
          <FadeIn delay={0}>
            <div style={{ position: 'relative' }}>
              <WorkCard product={products[5]} />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Artist quote strip ───────────────────────── */}
      <section
        style={{
          borderTop: '1px solid #e8e4dc',
          borderBottom: '1px solid #e8e4dc',
          padding: '6rem 2rem',
          textAlign: 'center',
        }}
      >
        <FadeIn>
          <blockquote style={{ margin: '0 auto', maxWidth: '700px' }}>
            <p
              style={{
                fontFamily: 'var(--font-cormorant, serif)',
                fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)',
                fontWeight: 300,
                fontStyle: 'italic',
                lineHeight: 1.5,
                color: '#1a1a1a',
                margin: '0 0 1.5rem',
              }}
            >
              &ldquo;I am not interested in what a painting looks like.
              <br />
              I am interested in what it does to you.&rdquo;
            </p>
            <cite
              style={{
                fontFamily: 'var(--font-dm-sans, sans-serif)',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#C9A84C',
                fontStyle: 'normal',
              }}
            >
              — Christina Xiao
            </cite>
          </blockquote>
        </FadeIn>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            grid-template-rows: auto 60vw;
          }
          .hero-left {
            padding: 7rem 1.5rem 3rem !important;
          }
          .works-row-1,
          .works-row-2 {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
