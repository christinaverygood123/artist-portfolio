import type { Metadata } from 'next';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';

export const metadata: Metadata = {
  title: 'About — Christina Xiao',
  description: 'Artist statement and exhibition history of Christina Xiao, contemporary painter based in Berlin.',
};

const exhibitions = [
  {
    year: '2025',
    title: 'The Weight of Light',
    venue: 'Galerie König, Berlin',
    type: 'Solo',
  },
  {
    year: '2024',
    title: 'Thresholds: New European Painting',
    venue: 'Serpentine Gallery, London',
    type: 'Group',
  },
  {
    year: '2024',
    title: 'Soft Geometries',
    venue: 'Fondation Maeght, Saint-Paul-de-Vence',
    type: 'Group',
  },
  {
    year: '2023',
    title: 'Interior Weather',
    venue: 'Galerie Chantal Crousel, Paris',
    type: 'Solo',
  },
  {
    year: '2023',
    title: 'Art Basel',
    venue: 'Messe Basel, Switzerland',
    type: 'Art Fair',
  },
  {
    year: '2022',
    title: 'Residency Exhibition',
    venue: 'Cité Internationale des Arts, Paris',
    type: 'Group',
  },
  {
    year: '2021',
    title: 'Quiet Violence',
    venue: 'Kunsthaus Zürich, Zürich',
    type: 'Solo',
  },
  {
    year: '2020',
    title: 'Emerging Painters Prize — Finalist',
    venue: 'Saatchi Gallery, London',
    type: 'Award',
  },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: '72px' }}>

      {/* ─── Artist intro ─────────────────────────────── */}
      <section style={{ maxWidth: '1400px', margin: '0 auto', padding: '6rem 2rem 7rem' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '6rem',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          {/* Photo */}
          <FadeIn>
            <div
              style={{
                position: 'relative',
                aspectRatio: '3/4',
                overflow: 'hidden',
                background: '#e8e4dc',
              }}
            >
              <Image
                src="https://picsum.photos/seed/artist/900/1200"
                alt="Christina Xiao, artist"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                style={{ objectFit: 'cover' }}
              />
              {/* Gold accent frame */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-1.5rem',
                  right: '-1.5rem',
                  width: '60%',
                  height: '60%',
                  border: '1px solid #C9A84C',
                  zIndex: -1,
                }}
              />
            </div>
          </FadeIn>

          {/* Statement */}
          <FadeIn delay={120}>
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.7rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#C9A84C',
                  display: 'block',
                  marginBottom: '1rem',
                }}
              >
                Artist Statement
              </span>
              <h1
                style={{
                  fontFamily: 'var(--font-cormorant, serif)',
                  fontSize: 'clamp(2.5rem, 4vw, 4.5rem)',
                  fontWeight: 300,
                  lineHeight: 1.1,
                  color: '#1a1a1a',
                  margin: '0 0 2rem',
                }}
              >
                Making visible
                <br />
                <em style={{ fontStyle: 'italic', color: '#C9A84C' }}>the invisible</em>
              </h1>

              <div
                style={{
                  width: '40px',
                  height: '1px',
                  background: '#C9A84C',
                  marginBottom: '2rem',
                }}
              />

              <p
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.95rem',
                  fontWeight: 300,
                  lineHeight: 1.85,
                  color: '#3a3a3a',
                  margin: '0 0 1.5rem',
                }}
              >
                I was born in Leipzig in 1988 and spent my childhood in a city still learning to read
                its own face. That early experience of a place between two versions of itself — before
                and after, loss and becoming — has never left my work.
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.95rem',
                  fontWeight: 300,
                  lineHeight: 1.85,
                  color: '#3a3a3a',
                  margin: '0 0 1.5rem',
                }}
              >
                My practice moves between oil painting, drawing, and mixed media. I am drawn to
                liminal states: the moment before sleep, the pause after speech, the quality of
                light that exists only at the exact turn of a season. I am trying to make paintings
                that function the way memory does — incomplete, radiant, unreliable.
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.95rem',
                  fontWeight: 300,
                  lineHeight: 1.85,
                  color: '#3a3a3a',
                  margin: 0,
                }}
              >
                I live and work in Berlin. My work is held in private collections in Europe and
                North America, and has been exhibited at institutions including the Serpentine Gallery
                and Kunsthaus Zürich.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── Exhibitions timeline ─────────────────────── */}
      <section
        style={{
          borderTop: '1px solid #e8e4dc',
          padding: '7rem 2rem',
          background: '#FAF9F6',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <FadeIn>
            <h2
              style={{
                fontFamily: 'var(--font-cormorant, serif)',
                fontSize: 'clamp(2rem, 3.5vw, 3.5rem)',
                fontWeight: 400,
                color: '#1a1a1a',
                margin: '0 0 4rem',
              }}
            >
              Exhibition History
            </h2>
          </FadeIn>

          {/* Timeline */}
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <div
              style={{
                position: 'absolute',
                left: '80px',
                top: 0,
                bottom: 0,
                width: '1px',
                background: '#e8e4dc',
              }}
              className="timeline-line"
            />

            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              {exhibitions.map((ex, i) => (
                <FadeIn key={i} delay={i * 60}>
                  <li
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '80px 1fr',
                      gap: '2.5rem',
                      paddingBottom: '2.5rem',
                      alignItems: 'start',
                      position: 'relative',
                    }}
                    className="timeline-item"
                  >
                    {/* Year */}
                    <span
                      style={{
                        fontFamily: 'var(--font-dm-sans, sans-serif)',
                        fontSize: '0.75rem',
                        fontWeight: 400,
                        letterSpacing: '0.05em',
                        color: '#C9A84C',
                        paddingTop: '0.15rem',
                        textAlign: 'right',
                        paddingRight: '2rem',
                      }}
                    >
                      {ex.year}
                    </span>

                    {/* Dot */}
                    <div style={{ position: 'relative' }}>
                      <div
                        style={{
                          position: 'absolute',
                          left: '-2.85rem',
                          top: '0.35rem',
                          width: '7px',
                          height: '7px',
                          borderRadius: '50%',
                          background: ex.type === 'Solo' ? '#C9A84C' : '#e8e4dc',
                          border: '1px solid #C9A84C',
                        }}
                      />
                      <div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-cormorant, serif)',
                            fontSize: '1.25rem',
                            fontWeight: 400,
                            color: '#1a1a1a',
                            margin: '0 0 0.25rem',
                          }}
                        >
                          {ex.title}
                        </h3>
                        <p
                          style={{
                            fontFamily: 'var(--font-dm-sans, sans-serif)',
                            fontSize: '0.8rem',
                            color: '#6b6b6b',
                            margin: '0 0 0.2rem',
                          }}
                        >
                          {ex.venue}
                        </p>
                        <span
                          style={{
                            fontFamily: 'var(--font-dm-sans, sans-serif)',
                            fontSize: '0.65rem',
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            color: ex.type === 'Solo' ? '#C9A84C' : '#6b6b6b',
                          }}
                        >
                          {ex.type}
                        </span>
                      </div>
                    </div>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─── Contact CTA ──────────────────────────────── */}
      <section
        style={{
          borderTop: '1px solid #e8e4dc',
          padding: '7rem 2rem',
          textAlign: 'center',
        }}
      >
        <FadeIn>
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
            Inquiries
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: 'clamp(2rem, 4vw, 4rem)',
              fontWeight: 300,
              color: '#1a1a1a',
              margin: '0 0 2rem',
            }}
          >
            Interested in a work?
          </h2>
          <a
            href="mailto:hello@christinaxiao.art"
            className="btn-purchase"
            style={{
              display: 'inline-block',
              padding: '1rem 3rem',
              fontSize: '0.75rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontFamily: 'var(--font-dm-sans, sans-serif)',
            }}
          >
            Get in Touch
          </a>
        </FadeIn>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .timeline-line {
            left: 60px !important;
          }
          .timeline-item {
            grid-template-columns: 60px 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
