'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiSend, FiCheckCircle, FiLoader, FiExternalLink } from 'react-icons/fi';
import { siteConfig } from '@/config/site';

export default function ChatInquiryCard() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill in all fields.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          pricePreference: 'quote',
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Could not send inquiry right now.');
      }
      setSubmitted(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        style={{
          marginTop: '10px',
          padding: '14px 16px',
          borderRadius: '12px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.35)',
          color: 'var(--text-primary)',
          fontSize: '0.84rem',
          lineHeight: 1.5,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600, marginBottom: '4px' }}>
          <FiCheckCircle size={15} color="#10B981" />
          Inquiry sent to YAWD Technologies!
        </div>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          We received your request and will reply to <strong>{email}</strong> within 24 hours.
        </p>
      </div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px 10px',
    borderRadius: '8px',
    border: '1px solid var(--border)',
    background: 'var(--surface-2)',
    color: 'var(--text-primary)',
    fontSize: '0.82rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginTop: '10px',
        padding: '12px',
        borderRadius: '12px',
        border: '1px solid var(--border)',
        background: 'var(--bg-2)',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-primary)' }}>
        Quick Project Inquiry
      </div>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={inputStyle}
        required
      />
      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
        required
      />
      <textarea
        placeholder="Briefly describe your project or idea..."
        rows={2}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ ...inputStyle, resize: 'vertical' }}
        required
      />
      {error && (
        <div style={{ fontSize: '0.75rem', color: '#EF4444' }}>{error}</div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
        <button
          type="submit"
          disabled={submitting}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 14px',
            borderRadius: '9999px',
            border: 'none',
            background: 'var(--accent)',
            color: '#FFFFFF',
            fontSize: '0.78rem',
            fontWeight: 600,
            cursor: submitting ? 'not-allowed' : 'pointer',
            opacity: submitting ? 0.7 : 1,
          }}
        >
          {submitting ? <FiLoader size={13} /> : <FiSend size={13} />}
          {submitting ? 'Sending...' : 'Send Inquiry'}
        </button>
        <div style={{ display: 'flex', gap: '10px', fontSize: '0.72rem' }}>
          <Link href="/contact" style={{ color: 'var(--accent)', textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
            Full form <FiExternalLink size={11} />
          </Link>
          <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#10B981', textDecoration: 'underline' }}>
            WhatsApp
          </a>
        </div>
      </div>
    </form>
  );
}

