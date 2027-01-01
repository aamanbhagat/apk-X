'use client';

import { ArrowUpRight, Loader2, Search, Star, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './CommandSearchModal.module.css';

interface SearchResultItem {
  slug: string;
  kind: 'game' | 'app';
  title: string;
  modLabel: string | null;
  version: string;
  iconUrl: string;
  rating: number;
  categorySlug: string;
}

interface CommandSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function CommandSearchModal({ open, onClose }: CommandSearchModalProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const fetchResults = useCallback(async (term: string, signal: AbortSignal) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(term)}&limit=6`, { signal });
      if (!res.ok) return;
      const data = (await res.json()) as { results?: SearchResultItem[] };
      setResults(data.results ?? []);
      setActiveIndex(0);
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        setResults([]);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      void fetchResults(query, controller.signal);
    }, query ? 140 : 0);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [open, query, fetchResults]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === 'ArrowUp' && results.length > 0) {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const active = results[activeIndex];
      if (query.trim() && !active) {
        onClose();
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      } else if (active) {
        onClose();
        router.push(`/${active.kind}/${active.slug}`);
      } else if (query.trim()) {
        onClose();
        router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      }
    }
  };

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label="Search games and apps"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.dialog} onKeyDown={handleKeyDown}>
        <form
          className={styles.inputRow}
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) {
              onClose();
              router.push(`/search?q=${encodeURIComponent(query.trim())}`);
            }
          }}
        >
          {loading ? (
            <Loader2 size={18} className={styles.inputIcon} />
          ) : (
            <Search size={18} className={styles.inputIcon} />
          )}
          <input
            ref={inputRef}
            id="command-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search games, apps, MODs, or categories…"
            className={styles.input}
            autoComplete="off"
          />
          <button type="button" onClick={onClose} className={styles.closeBtn} aria-label="Close search">
            <X size={18} />
          </button>
        </form>

        <div className={styles.body}>
          <div className={styles.label}>{query.trim() ? 'Matching Results' : 'Popular Downloads'}</div>
          {results.length > 0 ? (
            <ul className={styles.resultList} role="listbox">
              {results.map((item, idx) => (
                <li key={`${item.kind}-${item.slug}`} role="option" aria-selected={idx === activeIndex}>
                  <Link
                    href={`/${item.kind}/${item.slug}`}
                    onClick={onClose}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`${styles.resultItem} ${idx === activeIndex ? styles.resultItemActive : ''}`}
                  >
                    <div className={styles.resultIcon}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.iconUrl} alt="" width={44} height={44} loading="eager" />
                    </div>
                    <div className={styles.resultMeta}>
                      <span className={styles.resultTitle}>{item.title}</span>
                      <span className={styles.resultSub}>
                        <span className="mono">v{item.version}</span>
                        {item.modLabel && <span className="badge badge-mod">MOD</span>}
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                          <Star size={12} fill="currentColor" style={{ color: 'var(--star-color)' }} />
                          {item.rating.toFixed(1)}
                        </span>
                      </span>
                    </div>
                    <ArrowUpRight size={16} className={styles.resultArrow} />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.empty}>
              {loading ? 'Searching catalog…' : `No results found for "${query}". Try "drift", "vpn", or "offline".`}
            </div>
          )}
        </div>

        <div className={styles.footer}>
          <span>
            <span className={styles.kbd}>↑↓</span> navigate · <span className={styles.kbd}>↵</span> open ·{' '}
            <span className={styles.kbd}>ESC</span> close
          </span>
          {query.trim() && (
            <Link
              href={`/search?q=${encodeURIComponent(query.trim())}`}
              onClick={onClose}
              className={styles.footerLink}
            >
              View all results →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
