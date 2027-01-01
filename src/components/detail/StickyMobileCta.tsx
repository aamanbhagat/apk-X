'use client';

import { Download } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

interface StickyMobileCtaProps {
  slug: string;
  title: string;
  version: string;
  sizeLabel: string;
  iconUrl: string;
}

export function StickyMobileCta({ slug, title, version, sizeLabel, iconUrl }: StickyMobileCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 'var(--z-sticky)',
        padding: '10px 16px',
        background: 'var(--bg-header)',
        backdropFilter: 'blur(12px)',
        borderTop: '1px solid var(--border-default)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
      className="mobile-sticky-cta"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={iconUrl}
          alt=""
          width={38}
          height={38}
          style={{ borderRadius: '22%', flexShrink: 0, objectFit: 'cover' }}
        />
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontWeight: 700,
              fontSize: '0.86rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </div>
          <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            v{version} · {sizeLabel}
          </div>
        </div>
      </div>

      <Link href={`/download/${slug}`} className="btn btn-primary" style={{ padding: '9px 14px' }}>
        <Download size={15} />
        Get
      </Link>

      <style>{`
        @media (min-width: 980px) {
          .mobile-sticky-cta { display: none !important; }
        }
      `}</style>
    </div>
  );
}
