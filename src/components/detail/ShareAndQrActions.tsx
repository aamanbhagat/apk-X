'use client';

import { Bookmark, BookmarkCheck, Check, Copy, QrCode, Share2, X } from 'lucide-react';
import { deleteDoc, doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';
import type { AppKind } from '@/types/catalog';
import styles from './ShareAndQrActions.module.css';

interface ShareAndQrActionsProps {
  slug: string;
  kind: AppKind;
  title: string;
  version: string;
  iconUrl: string;
}

export function ShareAndQrActions({
  slug,
  kind,
  title,
  version,
  iconUrl,
}: ShareAndQrActionsProps) {
  const { user, signInWithGoogle, fallbackSignInUrl, authError } = useAuth();
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    let active = true;
    const ref = doc(db, 'bookmarks', `${user.uid}_${slug}`);
    getDoc(ref)
      .then((snap) => {
        if (active) setSaved(snap.exists());
      })
      .catch((err) => {
        console.error('Bookmark check failed:', err);
      });
    return () => {
      active = false;
    };
  }, [user, slug, kind]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setNote('Page link copied!');
      window.setTimeout(() => {
        setCopied(false);
        setNote(null);
      }, 2200);
    } catch {
      setNote('Could not copy link automatically.');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
        return;
      } catch {
        // User cancelled or share unsupported
      }
    }
    await handleCopyLink();
  };

  const handleOpenQr = async () => {
    setQrOpen(true);
    if (qrDataUrl) return;
    try {
      const targetUrl = `${window.location.origin}/download/${slug}`;
      const url = await QRCode.toDataURL(targetUrl, {
        width: 220,
        margin: 1,
        color: { dark: '#101714', light: '#ffffff' },
      });
      setQrDataUrl(url);
    } catch {
      setNote('Could not generate QR code.');
    }
  };

  const handleToggleBookmark = async () => {
    setNote(null);
    let currentUser = user;
    if (!currentUser) {
      currentUser = await signInWithGoogle();
      if (!currentUser) return;
    }

    setSaving(true);
    const ref = doc(db, 'bookmarks', `${currentUser.uid}_${slug}`);
    try {
      // Check live existence after sign-in to avoid overwriting immutable createdAt
      const snap = await getDoc(ref);
      if (snap.exists()) {
        await deleteDoc(ref);
        setSaved(false);
        setNote('Removed from your saved watchlist.');
      } else {
        await setDoc(ref, {
          ownerId: currentUser.uid,
          appSlug: slug,
          kind,
          title: title.slice(0, 100),
          version: version.slice(0, 32),
          iconUrl: iconUrl.slice(0, 240),
          createdAt: serverTimestamp(),
        });
        setSaved(true);
        setNote('Saved to your update watchlist!');
      }
    } catch (err) {
      setNote('Could not update watchlist.');
      handleFirestoreError(err, OperationType.WRITE, `bookmarks/${currentUser.uid}_${slug}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className={styles.row}>
        <button
          id="qr-download-trigger"
          type="button"
          onClick={handleOpenQr}
          className={styles.actionBtn}
        >
          <QrCode size={15} /> Scan QR
        </button>

        {kind !== 'pc' && (
          <button
            id="bookmark-app-btn"
            type="button"
            disabled={saving}
            onClick={handleToggleBookmark}
            className={`${styles.actionBtn} ${saved ? styles.bookmarked : ''}`}
            aria-pressed={saved}
          >
            {saved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            {saved ? 'Saved' : 'Save'}
          </button>
        )}

        <button type="button" onClick={handleCopyLink} className={styles.actionBtn}>
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Copied' : 'Copy Link'}
        </button>

        <button type="button" onClick={handleShare} className={styles.actionBtn}>
          <Share2 size={15} /> Share
        </button>
      </div>

      {note && (
        <span className={styles.statusNote} role="status">
          {note}
        </span>
      )}
      {authError && (
        <div style={{ fontSize: '0.82rem', color: 'var(--danger-color)' }} role="alert">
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
        </div>
      )}

      {qrOpen && (
        <div
          className={styles.backdrop}
          role="dialog"
          aria-modal="true"
          aria-label={`Scan QR code to download ${title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setQrOpen(false);
          }}
        >
          <div className={styles.modal}>
            <div className={styles.modalTop}>
              <span className={styles.modalTitle}>Download on Phone</span>
              <button
                type="button"
                onClick={() => setQrOpen(false)}
                aria-label="Close QR modal"
                style={{ padding: 6, borderRadius: 8, color: 'var(--text-muted)' }}
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.qrFrame}>
              {qrDataUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={qrDataUrl} alt={`QR code for ${title} download page`} width={220} height={220} />
              ) : (
                <div style={{ width: 220, height: 220 }} className="skeleton" />
              )}
            </div>

            <p className={styles.qrCaption}>
              Point your Android camera at this code to open <strong>{title}</strong> (v{version})
              directly on the download page.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
