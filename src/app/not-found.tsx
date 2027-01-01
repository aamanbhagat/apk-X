import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="container"
      style={{
        paddingBlock: 'clamp(64px, 12vw, 120px)',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <span className="badge badge-accent mono" style={{ fontSize: '0.85rem', padding: '5px 14px' }}>
        404
      </span>
      <h1 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.4rem)', fontWeight: 800 }}>
        Page not found
      </h1>
      <p style={{ color: 'var(--text-secondary)', maxWidth: 460 }}>
        The app, game, or category you&apos;re looking for may have moved or been archived.
      </p>
      <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="btn btn-primary">
          Back to Home
        </Link>
        <Link href="/search" className="btn btn-secondary">
          Search Catalog
        </Link>
      </div>
    </div>
  );
}
