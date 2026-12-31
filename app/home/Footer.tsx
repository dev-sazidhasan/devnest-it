'use client';

import { RiCodeSSlashLine, RiArrowRightLine, RiHeartFill } from 'react-icons/ri';

const footerLinks = {
  Company: [
    { label: 'About us', href: '#about' },
    { label: 'Our team', href: '#developer' },
  ],
  Services: [
    { label: 'Web development', href: '#services' },
    { label: 'Mobile apps', href: '#services' },
    { label: 'UI/UX design', href: '#services' },
    { label: 'Cloud solutions', href: '#services' },
  ],
  Contact: [
    { label: 'Start a project', href: '#contact' },
    { label: 'Get in touch', href: 'mailto:hello@devnestit.com' },
  ],
};

export default function Footer() {
  return (
    <footer style={{ position: 'relative', background: '#070a11', borderTop: '1px solid rgba(148,163,184,0.12)' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', padding: '64px 24px 28px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 1.5fr) repeat(3, minmax(130px, 1fr))', gap: 40, marginBottom: 56 }}>
          <div>
            <a href="#" aria-label="DevNest IT home" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 18, textDecoration: 'none' }}>
              <span style={{ width: 40, height: 40, borderRadius: 12, background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', display: 'grid', placeItems: 'center', color: '#fff' }}>
                <RiCodeSSlashLine size={20} />
              </span>
              <span>
                <span className="footer-brand-name" style={{ display: 'block', color: '#f8fafc', fontWeight: 700, fontSize: 17 }}>DevNest</span>
                <span className="footer-brand-tagline" style={{ display: 'block', marginTop: 2, color: '#a5b4fc', fontSize: 10, letterSpacing: 2.5, textTransform: 'uppercase' }}>IT Solutions</span>
              </span>
            </a>
            <p style={{ color: '#a7b1c2', fontSize: 14, lineHeight: 1.8, maxWidth: 310, margin: '0 0 20px' }}>
              Thoughtful digital products, web experiences, and technology solutions.
            </p>
            <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: '#c7d2fe', fontSize: 14, fontWeight: 600, textDecoration: 'none' }}>
              Let&apos;s talk <RiArrowRightLine />
            </a>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h2 style={{ color: '#f1f5f9', fontSize: 13, fontWeight: 650, margin: '8px 0 18px' }}>{category}</h2>
              <ul style={{ display: 'grid', gap: 12, listStyle: 'none', padding: 0, margin: 0 }}>
                {links.map(link => (
                  <li key={link.label}>
                    <a href={link.href} style={{ color: '#a7b1c2', fontSize: 13, textDecoration: 'none' }}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div style={{ borderTop: '1px solid rgba(148,163,184,0.12)', paddingTop: 22, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <p style={{ color: '#8b95a7', fontSize: 12, margin: 0 }}>© {new Date().getFullYear()} DevNest IT. All rights reserved.</p>
          <p style={{ color: '#8b95a7', fontSize: 12, display: 'flex', alignItems: 'center', gap: 6, margin: 0 }}>
            Made with <RiHeartFill aria-label="love" style={{ color: '#f472b6' }} /> in Bangladesh
          </p>
        </div>
      </div>
      <style>{`
        @media (max-width: 760px) {
          footer > div > div:first-child { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 28px !important; }
          footer > div > div:first-child > div:first-child { grid-column: 1 / -1; }
        }
        @media (max-width: 420px) {
          footer > div > div:first-child { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
