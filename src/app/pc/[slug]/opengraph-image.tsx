import { ImageResponse } from 'next/og';
import { getAppBySlug } from '@/lib/data/repository';
import { SITE_CONFIG } from '@/lib/seo/config';
import { slugToLabel } from '@/lib/utils/format';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function PcOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const app = await getAppBySlug(slug, 'pc');

  const title = app?.title ?? SITE_CONFIG.name;
  const version = app ? `v${app.latestVersion.version}` : 'Latest Release';
  const rating = app ? `★ ${app.rating.value.toFixed(1)}` : 'Verified';
  const sizeLabel = app?.latestVersion.sizeLabel ?? '';
  const sourceLabel = app?.sourceType === 'opensource-pc' ? 'Open Source PC' : 'Official PC App';
  const category = app ? slugToLabel(app.categorySlug.replace(/^pc-/, '')) : 'PC Software';
  const platforms = app?.platforms?.join(' · ') ?? 'Windows · macOS · Linux';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 68px',
          background: 'linear-gradient(135deg, #f5f7f6 0%, #e0f2fe 100%)',
          color: '#101714',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                background: '#0b875b',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              X
            </div>
            <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {SITE_CONFIG.name}
            </span>
          </div>

          <div
            style={{
              padding: '8px 20px',
              borderRadius: 999,
              background: '#dbeafe',
              color: '#1e40af',
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            {sourceLabel}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span style={{ fontSize: 24, fontWeight: 700, color: '#0369a1' }}>{category}</span>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            {title}
          </div>
          <div style={{ display: 'flex', gap: 22, fontSize: 28, color: '#43524b', fontWeight: 600 }}>
            <span>{version}</span>
            <span>·</span>
            <span>{sizeLabel}</span>
            <span>·</span>
            <span style={{ color: '#d97706' }}>{rating}</span>
          </div>
        </div>

        <div style={{ display: 'flex', fontSize: 22, color: '#5e6f67', fontWeight: 600 }}>
          {platforms} · Official Release Links
        </div>
      </div>
    ),
    { ...size }
  );
}
