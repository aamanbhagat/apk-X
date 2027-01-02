import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DownloadMirrorBox } from '@/components/download/DownloadMirrorBox';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getAppBySlug } from '@/lib/data/repository';
import { buildPageMetadata } from '@/lib/seo/metadata';
import { formatDate } from '@/lib/utils/format';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = await getAppBySlug(slug);
  if (!app) return {};
  // noindex, follow keeps all ranking authority concentrated on /game/[slug] or /app/[slug]
  return buildPageMetadata({
    title: `Download ${app.title} v${app.latestVersion.version} Mirrors`,
    description: `Choose a fast mirror and verify the SHA-256 checksum for ${app.title}.`,
    path: `/download/${app.slug}`,
    noIndex: true,
  });
}

export default async function DownloadPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ v?: string }>;
}) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const app = await getAppBySlug(slug);
  if (!app) notFound();

  const selectedVersion =
    (sp.v ? app.previousVersions.find((pv) => pv.version === sp.v) : undefined) ?? app.latestVersion;

  const isPc = app.kind === 'pc';
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    {
      name: app.kind === 'game' ? 'Games' : isPc ? 'PC Apps' : 'Apps',
      path: app.kind === 'game' ? '/games' : isPc ? '/pc-apps' : '/apps',
    },
    { name: app.title, path: `/${app.kind}/${app.slug}` },
    { name: `Download v${selectedVersion.version}`, path: `/download/${app.slug}` },
  ];

  const isSvg = app.iconUrl.endsWith('.svg');

  return (
    <div className="container page-stack" style={{ gap: 22, maxWidth: 860 }}>
      <Breadcrumbs items={breadcrumbs} />

      <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
        <div className="app-icon-frame" style={{ width: 68, height: 68 }}>
          <Image
            src={app.iconUrl}
            alt={`${app.title} icon`}
            width={68}
            height={68}
            priority
            unoptimized={isSvg}
          />
        </div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h1 style={{ fontSize: 'clamp(1.4rem, 2.8vw, 1.9rem)', fontWeight: 800 }}>
            Download {app.title}
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 4 }}>
            <span className="mono">v{selectedVersion.version}</span> · {selectedVersion.sizeLabel} ·{' '}
            {selectedVersion.format} · Released {formatDate(selectedVersion.releasedAt)}
          </p>
        </div>
        <Link href={`/${app.kind}/${app.slug}`} className="btn btn-secondary">
          <ArrowLeft size={15} /> Back to app
        </Link>
      </div>

      <DownloadMirrorBox
        title={app.title}
        packageName={app.packageName}
        version={selectedVersion}
        verificationUrl={app.fdroidUrl || app.officialStoreUrl || app.websiteUrl}
      />

      {app.previousVersions.length > 0 && (
        <section
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 18,
          }}
        >
          <h2 style={{ fontSize: '1.05rem', marginBottom: 12 }}>Available Versions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[app.latestVersion, ...app.previousVersions].map((ver) => {
              const active = ver.version === selectedVersion.version;
              return (
                <Link
                  key={ver.version}
                  href={`/download/${app.slug}?v=${encodeURIComponent(ver.version)}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${active ? 'var(--accent-primary)' : 'var(--border-subtle)'}`,
                    background: active ? 'var(--accent-soft)' : 'var(--bg-canvas)',
                    fontSize: '0.88rem',
                  }}
                >
                  <span className="mono" style={{ fontWeight: 700 }}>
                    v{ver.version} {ver.version === app.latestVersion.version ? '(Latest)' : ''}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    {ver.sizeLabel} · {ver.format} · {ver.architecture}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
