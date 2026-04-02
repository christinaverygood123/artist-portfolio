import Link from 'next/link';

const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'Artsy', href: '#' },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #e8e4dc',
        padding: '3rem 2rem',
        background: '#FAF9F6',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {/* Brand */}
        <div>
          <p
            style={{
              fontFamily: 'var(--font-cormorant, serif)',
              fontSize: '1.25rem',
              fontWeight: 500,
              color: '#1a1a1a',
              margin: '0 0 0.25rem',
            }}
          >
            Christina Xiao
          </p>
          <p
            style={{
              fontFamily: 'var(--font-dm-sans, sans-serif)',
              fontSize: '0.75rem',
              color: '#6b6b6b',
              letterSpacing: '0.04em',
              margin: 0,
            }}
          >
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        {/* Social */}
        <nav>
          <ul
            style={{
              display: 'flex',
              gap: '2rem',
              listStyle: 'none',
              margin: 0,
              padding: 0,
            }}
          >
            {socialLinks.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  className="nav-link"
                  style={{
                    fontFamily: 'var(--font-dm-sans, sans-serif)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#6b6b6b',
                    textDecoration: 'none',
                    transition: 'color 0.25s ease',
                  }}
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
