'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface ExpandableDescriptionProps {
  paragraphs: string[];
}

export function ExpandableDescription({ paragraphs }: ExpandableDescriptionProps) {
  const [expanded, setExpanded] = useState(false);
  const canCollapse = paragraphs.length > 2;

  return (
    <div>
      {/* Keep all paragraphs in DOM for SEO crawlers; collapse visually only */}
      <div
        className="prose"
        style={
          !expanded && canCollapse
            ? {
                maxHeight: '11.5em',
                overflow: 'hidden',
                maskImage: 'linear-gradient(180deg, black 62%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, black 62%, transparent 100%)',
              }
            : undefined
        }
      >
        {paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </div>

      {canCollapse && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="btn btn-ghost"
          style={{ marginTop: 8, paddingInline: 10, color: 'var(--accent-text)', fontSize: '0.86rem' }}
          aria-expanded={expanded}
        >
          {expanded ? (
            <>
              Hide full description <ChevronUp size={15} />
            </>
          ) : (
            <>
              Read full description <ChevronDown size={15} />
            </>
          )}
        </button>
      )}
    </div>
  );
}
