import { ImageResponse } from 'next/og';

export const alt = 'YAWD Technologies — You Ask, We Deliver | Software, Web & AI Solutions in Gurgaon';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #060913 0%, #0B1220 55%, #071915 100%)',
          color: '#F0F4F8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 40, fontWeight: 800, letterSpacing: '-0.03em' }}>
            <span style={{ color: '#00B4FF' }}>yawd</span>
            <span style={{ color: '#FFFFFF' }}>technologies</span>
            <span style={{ color: '#10E59A' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '10px 20px',
              borderRadius: 9999,
              border: '1px solid rgba(16, 229, 154, 0.45)',
              background: 'rgba(16, 229, 154, 0.12)',
              color: '#10E59A',
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            You Ask, We Deliver
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '940px' }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            Websites, SaaS, Mobile Apps &amp; AI Systems.
          </div>
          <div style={{ fontSize: 28, color: 'rgba(240, 244, 248, 0.78)', lineHeight: 1.4 }}>
            Software &amp; IT Services in Sector 50, Gurugram (Gurgaon), India — Built for Growing Businesses.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            paddingTop: '24px',
            fontSize: 22,
            color: 'rgba(240, 244, 248, 0.68)',
          }}
        >
          <span>www.yawdtechnologies.com</span>
          <span>hello@yawdtechnologies.com • +91 96435 65156</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

