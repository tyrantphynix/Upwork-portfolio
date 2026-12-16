'use client';

import { useEffect, useState } from 'react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Check if user already saw the preloader in this session
    if (typeof window !== 'undefined' && sessionStorage.getItem('yawd_portfolio_preloaded')) {
      setLoading(false);
      return;
    }

    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
    document.body.style.overflow = 'hidden';

    const isHome = typeof window !== 'undefined' && window.location.pathname === '/';
    let splineReady =
      !isHome ||
      (typeof window !== 'undefined' &&
        Boolean((window as unknown as { __yawdSplineReady?: boolean }).__yawdSplineReady));

    const handleSplineReady = () => {
      splineReady = true;
    };

    if (typeof window !== 'undefined' && isHome) {
      window.addEventListener('yawd-spline-ready', handleSplineReady);
    }

    // Safety timeout so slow/offline networks never stall the preloader
    const safetyTimer = setTimeout(() => {
      splineReady = true;
    }, 4500);

    // Smoothly advance to 85% while waiting for Spline, then finish to 100%
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        if (!splineReady) {
          if (prev >= 85) return 85;
          const step = prev < 60 ? Math.floor(Math.random() * 4) + 3 : 1;
          return Math.min(85, prev + step);
        }
        const step = Math.floor(Math.random() * 6) + 7;
        return prev + step > 100 ? 100 : prev + step;
      });
    }, 30);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimer);
      if (typeof window !== 'undefined' && isHome) {
        window.removeEventListener('yawd-spline-ready', handleSplineReady);
      }
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      try {
        sessionStorage.setItem('yawd_portfolio_preloaded', 'true');
      } catch (e) {}

      const exitTimer = setTimeout(() => {
        setExiting(true);
        if (typeof window !== 'undefined') {
          window.scrollTo(0, 0);
          window.dispatchEvent(new Event('scroll'));
        }
        document.body.style.overflow = '';
      }, 220);

      const destroyTimer = setTimeout(() => {
        setLoading(false);
      }, 620);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(destroyTimer);
      };
    }
  }, [progress]);

  if (!loading) return null;

  const ringRadius = 52;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (progress / 100) * ringCircumference;

  return (
    <div
      id="custom-p-preloader"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        backgroundColor: '#05070D',
        backgroundImage: `
          radial-gradient(circle at 50% 44%, rgba(0, 180, 255, 0.14) 0%, rgba(16, 229, 154, 0.08) 34%, transparent 68%),
          linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 48px 48px, 48px 48px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: exiting ? 0 : 1,
        transition: 'opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
        pointerEvents: exiting ? 'none' : 'auto',
        overflow: 'hidden',
      }}
    >
      {/* Breathing Ambient Halo */}
      <div
        style={{
          position: 'absolute',
          width: '340px',
          height: '340px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 180, 255, 0.16) 0%, rgba(16, 229, 154, 0.10) 45%, transparent 72%)',
          filter: 'blur(36px)',
          animation: 'preloaderPulse 3.2s ease-in-out infinite',
          pointerEvents: 'none',
        }}
      />

      {/* Central Content Container */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px',
          transform: exiting ? 'scale(0.96) translateY(-8px)' : 'none',
          transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Dual-Ring Orbital Emblem */}
        <div
          style={{
            position: 'relative',
            width: '128px',
            height: '128px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg
            width="128"
            height="128"
            viewBox="0 0 128 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ position: 'absolute', inset: 0 }}
          >
            <defs>
              <linearGradient id="yawdRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00B4FF" />
                <stop offset="100%" stopColor="#10E59A" />
              </linearGradient>
            </defs>

            {/* Outer Spinning Dashed Orbit */}
            <circle
              cx="64"
              cy="64"
              r="60"
              stroke="url(#yawdRingGrad)"
              strokeWidth="1"
              strokeDasharray="3 7"
              opacity="0.35"
              style={{
                transformOrigin: 'center',
                animation: 'preloaderSpin 22s linear infinite',
              }}
            />

            {/* Track Ring */}
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="2.5"
            />

            {/* Animated Progress Arc */}
            <circle
              cx="64"
              cy="64"
              r={ringRadius}
              stroke="url(#yawdRingGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
              transform="rotate(-90 64 64)"
              style={{
                transition: 'stroke-dashoffset 0.14s ease-out',
                filter: 'drop-shadow(0 0 6px rgba(0, 180, 255, 0.5))',
              }}
            />
          </svg>

          {/* Glowing YAWD Logo */}
          <img
            src="/images/yawd-logo.png"
            alt="YAWD Technologies"
            width={64}
            height={64}
            style={{
              width: '64px',
              height: '64px',
              objectFit: 'contain',
              opacity: 0.55 + (progress / 100) * 0.45,
              transform: `scale(${0.92 + (progress / 100) * 0.08})`,
              filter: 'drop-shadow(0 0 18px rgba(0, 180, 255, 0.35))',
              transition: 'opacity 0.15s ease-out, transform 0.15s ease-out',
            }}
          />
        </div>

        {/* Two-Tone Brand Wordmark */}
        <div
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1.35rem',
            fontWeight: 800,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            display: 'inline-flex',
            alignItems: 'baseline',
          }}
        >
          <span
            style={{
              background: 'linear-gradient(135deg, #00B4FF 0%, #10E59A 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            yawd
          </span>
          <span style={{ color: '#F0F4F8' }}>technologies</span>
          <span
            style={{
              background: 'linear-gradient(135deg, #00B4FF 0%, #10E59A 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginLeft: '1px',
            }}
          >
            .
          </span>
        </div>

        {/* Progress Bar + Percentage */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '280px',
              height: '5px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '9999px',
              overflow: 'hidden',
              position: 'relative',
              border: '1px solid rgba(255, 255, 255, 0.06)',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #00B4FF 0%, #10E59A 100%)',
                borderRadius: '9999px',
                transition: 'width 0.14s ease-out',
                boxShadow: '0 0 12px rgba(16, 229, 154, 0.65)',
              }}
            />
          </div>

          <div
            style={{
              width: '280px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              letterSpacing: '0.1em',
              color: 'rgba(240, 244, 248, 0.45)',
            }}
          >
            <span>INITIALIZING</span>
            <span style={{ color: '#10E59A', fontWeight: 700 }}>{progress}%</span>
          </div>
        </div>

        {/* Tagline Glass Pill */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '9999px',
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.09)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.12em',
            color: 'rgba(240, 244, 248, 0.65)',
            textTransform: 'uppercase',
          }}
        >
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: '#10E59A',
              display: 'inline-block',
              boxShadow: '0 0 8px rgba(16, 229, 154, 0.9)',
            }}
          />
          <span>You Ask, We Deliver</span>
        </div>
      </div>

      <style jsx global>{`
        @keyframes preloaderSpin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes preloaderPulse {
          0%, 100% { transform: scale(0.95); opacity: 0.75; }
          50% { transform: scale(1.08); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
