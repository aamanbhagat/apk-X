import { ImageResponse } from 'next/og';
import { SITE_CONFIG } from '@/lib/seo/config';

export const alt = `${SITE_CONFIG.name} — Verified Open-Source APKs & Official Android Apps`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpenGraphImage() {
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
          background: 'linear-gradient(135deg, #0b1411 0%, #0f241c 55%, #0c3d2c 100%)',
          color: '#ffffff',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              background: '#0b875b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 800,
              color: '#ffffff',
            }}
          >
            X
          </div>
          <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: '-0.02em' }}>
            {SITE_CONFIG.name}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, maxWidth: 920 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
            }}
          >
            Verified Open-Source APKs & Official Android Apps
          </div>
          <div style={{ fontSize: 26, color: '#a7f3d0', lineHeight: 1.4 }}>
            Direct F-Droid downloads · Previous versions · Official Google Play links
          </div>
        </div>

        <div style={{ display: 'flex', gap: 28, fontSize: 20, color: '#d1fae5' }}>
          <span>71 Real Apps & Games</span>
          <span>·</span>
          <span>Version Histories</span>
          <span>·</span>
          <span>Fast & Lightweight</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
