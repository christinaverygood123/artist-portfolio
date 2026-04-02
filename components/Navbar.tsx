'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  { label: 'Works', href: '/#works' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: 'mailto:hello@christinaxiao.art' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease',
        background: scrolled ? 'rgba(250,249,246,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #e8e4dc' : '1px solid transparent',
      }}
    >
      <nav
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
          height: '72px',
          display: 'grid',
          gridTemplateColumns: '1fr auto 1fr',
          alignItems: 'center',
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-cormorant, serif)',
            fontSize: '1.5rem',
            fontWeight: 500,
            letterSpacing: '0.04em',
            color: '#1a1a1a',
            textDecoration: 'none',
          }}
        >
          Christina Xiao
        </Link>

        {/* Desktop links — center column */}
        <ul
          style={{
            gap: '2.5rem',
            listStyle: 'none',
            margin: 0,
            padding: 0,
          }}
          className="hidden md:flex"
        >
          {links.map((l) => (
            <li key={l.label}>
              <Link
                href={l.href}
                className="nav-link"
                style={{
                  fontFamily: 'var(--font-dm-sans, sans-serif)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#1a1a1a',
                  textDecoration: 'none',
                }}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right spacer */}
        <div />

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex flex-col md:hidden"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            gap: '5px',
            padding: '4px',
          }}
          aria-label="Toggle menu"
        >
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '1px',
              background: '#1a1a1a',
              transition: 'transform 0.3s ease',
              transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none',
            }}
          />
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '1px',
              background: '#1a1a1a',
              opacity: menuOpen ? 0 : 1,
              transition: 'opacity 0.3s ease',
            }}
          />
          <span
            style={{
              display: 'block',
              width: '24px',
              height: '1px',
              background: '#1a1a1a',
              transition: 'transform 0.3s ease',
              transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          style={{
            background: 'rgba(250,249,246,0.97)',
            backdropFilter: 'blur(12px)',
            padding: '2rem',
            borderTop: '1px solid #e8e4dc',
          }}
          className="md:hidden"
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {links.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-cormorant, serif)',
                    fontSize: '1.8rem',
                    color: '#1a1a1a',
                    textDecoration: 'none',
                  }}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
