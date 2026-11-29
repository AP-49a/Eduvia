import React, { useState } from 'react';
import { Mail, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import GlassCard from '../../components/GlassCard.jsx';
import { useNotification } from '../../context/NotificationContext.jsx';

export const Contact = () => {
  const { showNotification } = useNotification();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const trimmedEmail = email.trim();
    const trimmedMsg = msg.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      const errText = 'Please enter a valid email address.';
      setErrorMessage(errText);
      showNotification('Invalid Email', errText, 'error');
      return;
    }

    if (trimmedMsg.length < 10) {
      const errText = 'Please describe your question or issue in at least 10 characters.';
      setErrorMessage(errText);
      showNotification('Message Too Short', errText, 'error');
      return;
    }

    const okText = 'Thank you for reaching out! Our Eduvia support team will reply shortly.';
    setSuccessMessage(okText);
    showNotification('Feedback Received', okText, 'success');
    setEmail('');
    setMsg('');
  };

  return (
    <div className="container" style={{ maxWidth: '640px', paddingTop: '40px', paddingBottom: '24px' }}>
      <GlassCard className="hover-lift">
        <h1 style={{ fontSize: '24px', fontWeight: 800, marginBottom: '8px' }} className="gradient-text">Contact Support</h1>
        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '20px', lineHeight: 1.6 }}>
          Have questions about courses, credits, or your account? Reach out directly or send us a message below.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
            marginBottom: '22px',
          }}
        >
          <a
            href="mailto:support@eduvia.edu"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid var(--glass-border)',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            <Mail size={16} color="var(--secondary)" aria-hidden="true" />
            <span>support@eduvia.edu</span>
          </a>

          <a
            href="tel:+18005550199"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '12px 14px',
              borderRadius: '10px',
              border: '1px solid var(--glass-border)',
              background: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontSize: '13px',
              fontWeight: 600,
            }}
          >
            <Phone size={16} color="var(--secondary)" aria-hidden="true" />
            <span>+1 (800) 555-0199</span>
          </a>
        </div>

        {errorMessage && (
          <div
            role="alert"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 14px',
              marginBottom: '16px',
              borderRadius: '8px',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              background: 'rgba(239, 68, 68, 0.08)',
              color: 'var(--danger)',
              fontSize: '13px',
            }}
          >
            <AlertCircle size={16} aria-hidden="true" />
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 14px',
              marginBottom: '16px',
              borderRadius: '8px',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              background: 'rgba(16, 185, 129, 0.08)',
              color: 'var(--accent)',
              fontSize: '13px',
            }}
          >
            <CheckCircle2 size={16} aria-hidden="true" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label htmlFor="contact-email" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
              Email Address
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="glass-input"
              required
            />
          </div>
          <div>
            <label htmlFor="contact-message" style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px' }}>
              Message Description
            </label>
            <textarea
              id="contact-message"
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Tell us how we can help..."
              className="glass-input"
              style={{ minHeight: '110px' }}
              required
            />
          </div>
          <button type="submit" className="btn btn-secondary" style={{ width: '100%', padding: '12px' }}>
            Submit Query
          </button>
        </form>
      </GlassCard>
    </div>
  );
};

export default Contact;
