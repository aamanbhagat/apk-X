import { Star } from 'lucide-react';

interface RatingStarsProps {
  value: number;
  count?: number;
  size?: number;
  compact?: boolean;
}

export function RatingStars({ value, count, size = 14, compact = false }: RatingStarsProps) {
  const full = Math.round(value);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: compact ? 3 : 5,
        fontSize: compact ? '0.78rem' : '0.88rem',
        color: 'var(--text-secondary)',
      }}
      aria-label={`Rated ${value.toFixed(1)} out of 5 stars${count ? ` from ${count} votes` : ''}`}
    >
      {compact ? (
        <Star size={size} fill="currentColor" style={{ color: 'var(--star-color)', flexShrink: 0 }} />
      ) : (
        <span style={{ display: 'inline-flex', gap: 1 }} aria-hidden="true">
          {[1, 2, 3, 4, 5].map((i) => (
            <Star
              key={i}
              size={size}
              fill={i <= full ? 'currentColor' : 'none'}
              style={{ color: i <= full ? 'var(--star-color)' : 'var(--star-empty)' }}
            />
          ))}
        </span>
      )}
      <strong className="mono" style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
        {value.toFixed(1)}
      </strong>
      {typeof count === 'number' && !compact && (
        <span style={{ color: 'var(--text-muted)' }}>({count.toLocaleString('en-US')})</span>
      )}
    </span>
  );
}
