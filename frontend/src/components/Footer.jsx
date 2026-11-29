import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import EduviaLogo from './EduviaLogo.jsx';

export const Footer = () => {
  const { user } = useAuth();
  const currentYear = new Date().getFullYear();

  const links = [
    { label: 'Explore', to: '/search' },
    { label: 'About', to: '/about' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms of Service', to: '/terms' },
    ...(user?.role === 'admin' ? [{ label: 'Admin', to: '/admin' }] : []),
  ];

  return (
    <footer
      style={{
        borderTop: '1px solid var(--glass-border)',
        padding: '32px 0',
        marginTop: '64px',
        color: 'var(--text-secondary)',
        fontSize: '13px',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
        }}
      >
        <style>{`
          .footer-brand-col {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
          }
          .footer-contact-links {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 14px;
            font-size: 12px;
            color: var(--text-muted);
          }
          @media (min-width: 768px) {
            .footer-wrap {
              flex-direction: row !important;
              align-items: flex-start !important;
            }
            .footer-brand-col {
              align-items: flex-start;
            }
            .footer-contact-links {
              justify-content: flex-start;
            }
          }
        `}</style>
        <div
          className="footer-wrap"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div className="footer-brand-col">
            <Link to="/" aria-label="Eduvia home" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
              <EduviaLogo />
            </Link>
            <div className="footer-contact-links">
              <a
                href="mailto:support@eduvia.edu"
                style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <Mail size={13} aria-hidden="true" /> support@eduvia.edu
              </a>
              <a
                href="tel:+18005550199"
                style={{ color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <Phone size={13} aria-hidden="true" /> +1 (800) 555-0199
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" style={{ display: 'flex', gap: '18px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div style={{ width: '100%', borderTop: '1px solid var(--glass-border)', paddingTop: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
          &copy; {currentYear} Eduvia. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
