import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, LifeBuoy } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { useTheme } from '../../context/ThemeContext.jsx';
import GlassCard from '../../components/GlassCard.jsx';

export const NotFound = () => {
  const { user } = useAuth();
  const { theme } = useTheme();
  const mark = theme === 'dark' ? '/eduvia-mark-dark.svg' : '/eduvia-mark.svg';

  return (
    <div
      className="container"
      style={{
        maxWidth: '580px',
        paddingTop: '64px',
        paddingBottom: '40px',
        textAlign: 'center',
      }}
    >
      <GlassCard
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          alignItems: 'center',
          padding: '44px 28px',
        }}
      >
        <img src={mark} alt="Eduvia" style={{ width: '48px', height: '48px' }} />
        <span
          className="badge badge-gold"
          style={{ letterSpacing: '0.08em', fontSize: '11px' }}
        >
          ERROR 404
        </span>
        <h1 style={{ fontSize: 'clamp(28px, 5vw, 38px)', fontWeight: 800, lineHeight: 1.15 }}>
          Page not found
        </h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '420px' }}>
          The page you are looking for doesn&apos;t exist, may have moved, or the link is outdated.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
            marginTop: '8px',
          }}
        >
          <Link to={user ? '/dashboard' : '/'} className="btn btn-primary btn-sm">
            <Home size={15} />
            {user ? 'Go to Dashboard' : 'Back to Home'}
          </Link>
          <Link to="/search" className="btn btn-outline btn-sm">
            <Compass size={15} />
            Explore Courses
          </Link>
          <Link to="/contact" className="btn btn-outline btn-sm">
            <LifeBuoy size={15} />
            Contact Support
          </Link>
        </div>
      </GlassCard>
    </div>
  );
};

export default NotFound;
