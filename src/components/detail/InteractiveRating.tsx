'use client';

import { MessageSquare, Star, Trash2 } from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';

interface ReviewDoc {
  id: string;
  appSlug: string;
  ownerId: string;
  authorName: string;
  rating: number;
  comment: string;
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

interface InteractiveRatingProps {
  appSlug: string;
  initialValue: number;
  initialCount: number;
  appTitle: string;
}

export function InteractiveRating({
  appSlug,
  initialValue,
  initialCount,
  appTitle,
}: InteractiveRatingProps) {
  const { user, signInWithGoogle, authError, fallbackSignInUrl } = useAuth();
  const [reviews, setReviews] = useState<ReviewDoc[]>([]);
  const [selectedStar, setSelectedStar] = useState<number>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const q = query(collection(db, 'reviews'), where('appSlug', '==', appSlug));
    getDocs(q)
      .then((snap) => {
        if (!active) return;
        const list = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<ReviewDoc, 'id'>) }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
        setReviews(list);
      })
      .catch((err) => {
        console.error('Could not load reviews:', err);
      });
    return () => {
      active = false;
    };
  }, [appSlug]);

  const totalExtra = reviews.length;
  const extraSum = reviews.reduce((sum, r) => sum + r.rating, 0);
  const count = initialCount + totalExtra;
  const displayAvg = (initialValue * initialCount + extraSum) / Math.max(1, count);
  const activeStars = hovered ?? (selectedStar > 0 ? selectedStar : Math.round(displayAvg));

  const myReview = user ? reviews.find((r) => r.ownerId === user.uid) : null;

  const handleSaveReview = async (ratingToSave: number) => {
    setStatusMsg(null);
    setErrorMsg(null);
    let currentUser = user;
    if (!currentUser) {
      currentUser = await signInWithGoogle();
      if (!currentUser) return;
    }

    setSubmitting(true);
    const reviewId = `${appSlug}_${currentUser.uid}`;
    const existingMine = reviews.find((r) => r.id === reviewId);
    const cleanComment = comment.trim().slice(0, 400);
    const safeName =
      currentUser.displayName && currentUser.displayName.length > 0
        ? currentUser.displayName.slice(0, 60)
        : 'APK-X User';

    try {
      if (existingMine) {
        await updateDoc(doc(db, 'reviews', reviewId), {
          rating: ratingToSave,
          comment: cleanComment,
        });
        setReviews((prev) =>
          prev.map((r) =>
            r.id === reviewId ? { ...r, rating: ratingToSave, comment: cleanComment } : r
          )
        );
      } else {
        await setDoc(doc(db, 'reviews', reviewId), {
          appSlug,
          ownerId: currentUser.uid,
          authorName: safeName,
          rating: ratingToSave,
          comment: cleanComment,
          createdAt: serverTimestamp(),
        });
        setReviews((prev) => [
          {
            id: reviewId,
            appSlug,
            ownerId: currentUser.uid,
            authorName: safeName,
            rating: ratingToSave,
            comment: cleanComment,
            createdAt: Timestamp.now(),
          },
          ...prev.filter((r) => r.id !== reviewId),
        ]);
      }
      setSelectedStar(ratingToSave);
      setStatusMsg(`Saved your ${ratingToSave}/5 rating for ${appTitle}!`);
    } catch (err) {
      setErrorMsg('Could not save your rating. Please try again.');
      handleFirestoreError(
        err,
        existingMine ? OperationType.UPDATE : OperationType.CREATE,
        `reviews/${reviewId}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    setErrorMsg(null);
    setSubmitting(true);
    try {
      await deleteDoc(doc(db, 'reviews', reviewId));
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
      setSelectedStar(0);
      setComment('');
      setStatusMsg('Your review was deleted.');
    } catch (err) {
      setErrorMsg('Could not delete review.');
      handleFirestoreError(err, OperationType.DELETE, `reviews/${reviewId}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          padding: '18px 20px',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-lg)',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span
                className="mono"
                style={{ fontSize: '1.7rem', fontWeight: 700, color: 'var(--text-primary)' }}
              >
                {displayAvg.toFixed(1)}
              </span>
              <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                out of 5 · {count.toLocaleString('en-US')} ratings
              </span>
            </div>
            <div
              style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 2 }}
              role="status"
            >
              {statusMsg ??
                (myReview
                  ? `You rated this ${myReview.rating}/5.`
                  : 'Select a star to rate (Google Sign-In required to save)')}
            </div>
          </div>

          <div
            style={{ display: 'inline-flex', gap: 4 }}
            role="group"
            aria-label={`Rate ${appTitle}`}
            onMouseLeave={() => setHovered(null)}
          >
            {[1, 2, 3, 4, 5].map((star) => {
              const filled = star <= activeStars;
              return (
                <button
                  key={star}
                  type="button"
                  disabled={submitting}
                  onMouseEnter={() => setHovered(star)}
                  onClick={() => setSelectedStar(star)}
                  aria-label={`Select ${star} star${star > 1 ? 's' : ''}`}
                  aria-pressed={selectedStar === star}
                  style={{
                    padding: 4,
                    borderRadius: 6,
                    color: filled ? 'var(--star-color)' : 'var(--star-empty)',
                  }}
                >
                  <Star size={24} fill={filled ? 'currentColor' : 'none'} />
                </button>
              );
            })}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSaveReview(selectedStar || myReview?.rating || 5);
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
        >
          <label htmlFor={`review-comment-${appSlug}`} className="sr-only">
            Short review comment
          </label>
          <textarea
            id={`review-comment-${appSlug}`}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={400}
            placeholder="Share a quick note (e.g. 'Works smoothly on Android 15!')"
            style={{
              width: '100%',
              minHeight: 74,
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-default)',
              background: 'var(--bg-canvas)',
              fontSize: '0.9rem',
              resize: 'vertical',
            }}
          />
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              <MessageSquare size={15} />
              {submitting ? 'Saving…' : myReview ? 'Update Review' : 'Post Rating'}
            </button>
            {myReview && (
              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleDeleteReview(myReview.id)}
                className="btn btn-secondary"
              >
                <Trash2 size={14} /> Delete mine
              </button>
            )}
          </div>
        </form>

        {(errorMsg || authError) && (
          <div style={{ fontSize: '0.84rem', color: 'var(--danger-color)' }} role="alert">
            {errorMsg || authError}{' '}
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
      </div>

      {reviews.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {reviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                padding: '14px 16px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <strong style={{ fontSize: '0.9rem' }}>{rev.authorName}</strong>
                <span
                  className="mono"
                  style={{ fontSize: '0.8rem', color: 'var(--star-color)', fontWeight: 700 }}
                >
                  {'★'.repeat(rev.rating)} {rev.rating}.0
                </span>
              </div>
              {rev.comment && (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {rev.comment}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
