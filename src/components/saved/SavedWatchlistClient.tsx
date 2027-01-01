'use client';

import { Bookmark, LogIn, Trash2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { collection, deleteDoc, doc, onSnapshot, query, Timestamp, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';

interface BookmarkItem {
  id: string;
  ownerId: string;
  appSlug: string;
  kind: 'game' | 'app';
  title: string;
  version: string;
  iconUrl: string;
  createdAt: Timestamp | string | null;
}

function toMillis(val: Timestamp | string | null | undefined): number {
  if (!val) return 0;
  if (typeof val === 'string') {
    const t = Date.parse(val);
    return Number.isNaN(t) ? 0 : t;
  }
  return val.toMillis();
}

export function SavedWatchlistClient() {
  const { user, loading, signInWithGoogle, authError, fallbackSignInUrl } = useAuth();
  const [items, setItems] = useState<BookmarkItem[]>([]);
  const [loadedUid, setLoadedUid] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      return;
    }
    const uid = user.uid;
    const q = query(collection(db, 'bookmarks'), where('ownerId', '==', uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<BookmarkItem, 'id'>) }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
        setItems(list);
        setLoadedUid(uid);
      },
      (err) => {
        setLoadedUid(uid);
        handleFirestoreError(err, OperationType.LIST, 'bookmarks');
      }
    );
    return () => unsub();
  }, [user]);

  const fetching = Boolean(user && loadedUid !== user.uid);

  const handleRemove = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'bookmarks', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `bookmarks/${id}`);
    }
  };

  if (loading) {
    return <div className="skeleton" style={{ height: 140, borderRadius: 20 }} />;
  }

  if (!user) {
    return (
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '44px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <Bookmark size={32} style={{ color: 'var(--accent-primary)' }} />
        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Sign in to view your saved watchlist</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 440, fontSize: '0.94rem' }}>
          Keep track of your favorite Android games and apps across devices and quickly check when
          newer versions arrive.
        </p>
        <button type="button" onClick={() => void signInWithGoogle()} className="btn btn-primary btn-lg">
          <LogIn size={17} /> Sign in with Google
        </button>
        {authError && (
          <p style={{ color: 'var(--danger-color)', fontSize: '0.86rem' }} role="alert">
            {authError}{' '}
            {fallbackSignInUrl && (
              <a
                href={fallbackSignInUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', fontWeight: 600 }}
              >
                Open in Browser to Sign In
              </a>
            )}
          </p>
        )}
      </div>
    );
  }

  if (fetching) {
    return <div className="skeleton" style={{ height: 120, borderRadius: 20 }} />;
  }

  if (items.length === 0) {
    return (
      <div
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-xl)',
          padding: '44px 24px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <p style={{ color: 'var(--text-secondary)' }}>
          You haven&apos;t saved any apps yet. Tap <strong>Save</strong> on any game or app page to
          track it here.
        </p>
        <Link href="/games" className="btn btn-primary">
          Browse Games
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 14,
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-lg)',
            padding: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <Link
            href={`/${item.kind}/${item.appSlug}`}
            className="app-icon-frame"
            style={{ width: 54, height: 54 }}
          >
            <Image
              src={item.iconUrl}
              alt={item.title}
              width={54}
              height={54}
              unoptimized={item.iconUrl.endsWith('.svg')}
            />
          </Link>
          <div style={{ flex: 1, minWidth: 0 }}>
            <Link
              href={`/${item.kind}/${item.appSlug}`}
              style={{
                fontWeight: 700,
                fontSize: '0.94rem',
                display: 'block',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {item.title}
            </Link>
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              v{item.version}
            </span>
          </div>
          <button
            type="button"
            onClick={() => void handleRemove(item.id)}
            aria-label={`Remove ${item.title} from watchlist`}
            style={{ padding: 8, color: 'var(--text-muted)', borderRadius: 8 }}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
