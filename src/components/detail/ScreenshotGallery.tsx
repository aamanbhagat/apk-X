'use client';

import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { AppScreenshot } from '@/types/catalog';
import styles from './ScreenshotGallery.module.css';

interface ScreenshotGalleryProps {
  screenshots: AppScreenshot[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? 0 : (i + 1) % screenshots.length));
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) => (i === null ? 0 : (i - 1 + screenshots.length) % screenshots.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, screenshots.length]);

  if (screenshots.length === 0) return null;

  const active = activeIdx !== null ? screenshots[activeIdx] : null;

  return (
    <>
      <div className={`${styles.strip} no-scrollbar`} aria-label="App screenshots">
        {screenshots.map((shot, idx) => (
          <button
            key={`${shot.url}-${idx}`}
            type="button"
            className={styles.thumb}
            onClick={() => setActiveIdx(idx)}
            aria-label={`View screenshot ${idx + 1}: ${shot.alt}`}
          >
            <Image
              src={shot.url}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="360px"
            />
          </button>
        ))}
      </div>

      {active && activeIdx !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Screenshot viewer"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIdx(null);
          }}
        >
          <button
            type="button"
            className={`${styles.ctrlBtn} ${styles.close}`}
            onClick={() => setActiveIdx(null)}
            aria-label="Close screenshot viewer"
          >
            <X size={20} />
          </button>

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                className={`${styles.ctrlBtn} ${styles.prev}`}
                onClick={() => setActiveIdx((activeIdx - 1 + screenshots.length) % screenshots.length)}
                aria-label="Previous screenshot"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className={`${styles.ctrlBtn} ${styles.next}`}
                onClick={() => setActiveIdx((activeIdx + 1) % screenshots.length)}
                aria-label="Next screenshot"
              >
                <ChevronRight size={22} />
              </button>
            </>
          )}

          <div className={styles.lightboxImgWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={active.url} alt={active.alt} />
          </div>

          <div className={styles.caption}>
            {activeIdx + 1} / {screenshots.length} — {active.alt}
          </div>
        </div>
      )}
    </>
  );
}
