'use client';

import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useState } from 'react';
import { useAuth } from '@/components/providers/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';
import styles from './SubmissionForm.module.css';

interface SubmissionFormProps {
  kind: 'request-app' | 'feedback' | 'dmca' | 'broken-link';
  subjectLabel: string;
  subjectPlaceholder: string;
  detailsPlaceholder: string;
  includeUrl?: boolean;
  submitLabel: string;
}

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.][a-zA-Z]{2,}$/;

export function SubmissionForm({
  kind,
  subjectLabel,
  subjectPlaceholder,
  detailsPlaceholder,
  includeUrl = false,
  submitLabel,
}: SubmissionFormProps) {
  const { user, signInWithGoogle, authError, fallbackSignInUrl } = useAuth();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('idle');
    setMessage('');
    setFieldErrors({});

    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    const subject = String(fd.get('subject') ?? '').trim();
    const targetUrl = String(fd.get('targetUrl') ?? '').trim();
    const details = String(fd.get('details') ?? '').trim();

    const errs: Record<string, string> = {};
    if (name.length < 2 || name.length > 80) errs.name = 'Please enter 2–80 characters.';
    if (!EMAIL_RE.test(email) || email.length > 120)
      errs.email = 'Please enter a valid email address.';
    if (subject.length < 3 || subject.length > 140)
      errs.subject = 'Please provide a clear title (3–140 characters).';
    if (details.length < 12 || details.length > 2000)
      errs.details = 'Please include at least 12 characters of detail.';
    if (
      targetUrl &&
      (targetUrl.length > 300 ||
        (!targetUrl.startsWith('https://') && !targetUrl.startsWith('http://')))
    ) {
      errs.targetUrl = 'Please enter a valid http:// or https:// URL (under 300 characters).';
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setStatus('error');
      setMessage('Please fix the highlighted fields and try again.');
      return;
    }

    let currentUser = user;
    if (!currentUser) {
      currentUser = await signInWithGoogle();
      if (!currentUser) return;
    }

    if (!currentUser.email || !currentUser.emailVerified) {
      setStatus('error');
      setMessage('A verified Google account email is required to submit this form.');
      return;
    }

    setPending(true);
    try {
      const docRef = await addDoc(collection(db, 'submissions'), {
        kind,
        ownerId: currentUser.uid,
        accountEmail: currentUser.email,
        name,
        email,
        subject,
        targetUrl,
        details,
        status: 'open',
        createdAt: serverTimestamp(),
      });
      setStatus('success');
      setMessage(
        `Saved successfully (Ref: ${docRef.id.slice(0, 8).toUpperCase()}). Track or review updates anytime.`
      );
      form.reset();
    } catch (err) {
      setStatus('error');
      setMessage('Could not save your submission. Please verify your inputs and try again.');
      handleFirestoreError(err, OperationType.CREATE, 'submissions');
    } finally {
      setPending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.card} noValidate>
      {status === 'success' && (
        <div className={styles.bannerSuccess} role="status">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>{message}</span>
        </div>
      )}

      {(status === 'error' || authError) && (
        <div className={styles.bannerError} role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            {authError || message}{' '}
            {fallbackSignInUrl && (
              <a
                href={fallbackSignInUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', fontWeight: 700 }}
              >
                Open in Browser to Sign In
              </a>
            )}
          </span>
        </div>
      )}

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor={`${kind}-name`} className={styles.label}>
            Your Name
          </label>
          <input
            id={`${kind}-name`}
            name="name"
            type="text"
            defaultValue={user?.displayName ?? ''}
            required
            maxLength={80}
            className={styles.input}
            placeholder="Alex Rivera"
          />
          {fieldErrors.name && <span className={styles.errorText}>{fieldErrors.name}</span>}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${kind}-email`} className={styles.label}>
            Contact Email
          </label>
          <input
            id={`${kind}-email`}
            name="email"
            type="email"
            defaultValue={user?.email ?? ''}
            required
            maxLength={120}
            className={styles.input}
            placeholder="you@example.com"
          />
          {fieldErrors.email && <span className={styles.errorText}>{fieldErrors.email}</span>}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${kind}-subject`} className={styles.label}>
          {subjectLabel}
        </label>
        <input
          id={`${kind}-subject`}
          name="subject"
          type="text"
          required
          maxLength={140}
          className={styles.input}
          placeholder={subjectPlaceholder}
        />
        {fieldErrors.subject && <span className={styles.errorText}>{fieldErrors.subject}</span>}
      </div>

      {includeUrl && (
        <div className={styles.field}>
          <label htmlFor={`${kind}-url`} className={styles.label}>
            Target Page or Reference URL (optional)
          </label>
          <input
            id={`${kind}-url`}
            name="targetUrl"
            type="url"
            maxLength={300}
            className={styles.input}
            placeholder="https://..."
          />
          {fieldErrors.targetUrl && (
            <span className={styles.errorText}>{fieldErrors.targetUrl}</span>
          )}
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor={`${kind}-details`} className={styles.label}>
          Details
        </label>
        <textarea
          id={`${kind}-details`}
          name="details"
          required
          maxLength={2000}
          className={styles.textarea}
          placeholder={detailsPlaceholder}
        />
        {fieldErrors.details && <span className={styles.errorText}>{fieldErrors.details}</span>}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
        <button type="submit" disabled={pending} className="btn btn-primary btn-lg">
          <Send size={16} />
          {pending ? 'Saving…' : submitLabel}
        </button>
        {!user && (
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Sign in with Google on submit to save your ticket.
          </span>
        )}
      </div>
    </form>
  );
}
