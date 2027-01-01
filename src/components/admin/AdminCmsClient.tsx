'use client';

import {
  CheckCircle2,
  Inbox,
  LogIn,
  LogOut,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { useAuth } from '@/components/providers/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase/client';
import styles from './AdminCmsClient.module.css';

function toMillis(val: Timestamp | string | null | undefined): number {
  if (!val) return 0;
  if (typeof val === 'string') {
    const t = Date.parse(val);
    return Number.isNaN(t) ? 0 : t;
  }
  return val.toMillis();
}

interface CatalogOverrideDoc {
  slug: string;
  kind: 'game' | 'app';
  title: string;
  packageName: string;
  categorySlug: string;
  version: string;
  sizeLabel: string;
  minAndroid: string;
  format: 'APK' | 'XAPK' | 'APKS';
  isMod: boolean;
  modLabel: string;
  isOffline: boolean;
  tagline: string;
  shortDescription: string;
  changelog: string;
  iconUrl: string;
  updatedAt: Timestamp | string | null;
  createdBy: string;
}

interface SubmissionDoc {
  id: string;
  kind: 'request-app' | 'feedback' | 'dmca' | 'broken-link';
  ownerId: string;
  accountEmail?: string;
  name: string;
  email: string;
  subject: string;
  targetUrl?: string;
  details: string;
  status: 'open' | 'reviewed' | 'resolved';
  createdAt: Timestamp | string | null;
}

export function AdminCmsClient() {
  const { user, loading, isAdmin, signInWithGoogle, signOutUser, authError, fallbackSignInUrl } =
    useAuth();
  const [tab, setTab] = useState<'apps' | 'submissions'>('apps');
  const [apps, setApps] = useState<CatalogOverrideDoc[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionDoc[]>([]);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user || !isAdmin) return;

    const unsubApps = onSnapshot(
      collection(db, 'catalogApps'),
      (snap) => {
        const list = snap.docs
          .map((d) => d.data() as CatalogOverrideDoc)
          .sort((a, b) => toMillis(b.updatedAt) - toMillis(a.updatedAt));
        setApps(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'catalogApps')
    );

    const unsubSubs = onSnapshot(
      collection(db, 'submissions'),
      (snap) => {
        const list = snap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<SubmissionDoc, 'id'>) }))
          .sort((a, b) => toMillis(b.createdAt) - toMillis(a.createdAt));
        setSubmissions(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'submissions')
    );

    return () => {
      unsubApps();
      unsubSubs();
    };
  }, [user, isAdmin]);

  const handleSaveApp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setStatusMsg(null);
    setSaving(true);

    const form = e.currentTarget;
    const fd = new FormData(form);
    const slug = String(fd.get('slug') ?? '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    if (slug.length < 3 || slug.length > 80 || !/^[a-z0-9][a-z0-9-]*[a-z0-9]$/.test(slug)) {
      setStatusMsg('Slug must be 3–80 chars, lowercase letters/numbers/hyphens, starting & ending with alphanumeric.');
      setSaving(false);
      return;
    }

    const rawIcon = String(fd.get('iconUrl') ?? '').trim() || '/images/icons/drift-horizon.jpg';
    if (
      rawIcon.includes('..') ||
      rawIcon.length > 240 ||
      (!rawIcon.startsWith('/images/') && !rawIcon.startsWith('https://'))
    ) {
      setStatusMsg('Icon URL must start with /images/ or https:// and contain no ".." segments.');
      setSaving(false);
      return;
    }

    const payload = {
      slug,
      kind: fd.get('kind') === 'app' ? 'app' : 'game',
      title: String(fd.get('title') ?? '').trim().slice(0, 100),
      packageName: String(fd.get('packageName') ?? '').trim().slice(0, 120),
      categorySlug: String(fd.get('categorySlug') ?? 'action').trim().slice(0, 48),
      version: String(fd.get('version') ?? '').trim().slice(0, 32),
      sizeLabel: String(fd.get('sizeLabel') ?? '').trim().slice(0, 24),
      minAndroid: String(fd.get('minAndroid') ?? '8.0').trim().slice(0, 16),
      format:
        fd.get('format') === 'XAPK' ? 'XAPK' : fd.get('format') === 'APKS' ? 'APKS' : 'APK',
      isMod: fd.get('isMod') === 'on',
      modLabel: String(fd.get('modLabel') ?? '').trim().slice(0, 64),
      isOffline: fd.get('isOffline') === 'on',
      tagline: String(fd.get('tagline') ?? '').trim().slice(0, 160),
      shortDescription: String(fd.get('shortDescription') ?? '').trim().slice(0, 320),
      changelog: String(fd.get('changelog') ?? '').trim().slice(0, 500),
      iconUrl: rawIcon,
      updatedAt: serverTimestamp(),
      createdBy: user.uid,
    };

    try {
      await setDoc(doc(db, 'catalogApps', slug), payload);
      setStatusMsg(`Saved "${payload.title}" (v${payload.version}) to catalogApps.`);
      form.reset();
    } catch (err) {
      setStatusMsg('Could not save release. Check field formats and admin permissions.');
      handleFirestoreError(err, OperationType.WRITE, `catalogApps/${slug}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteApp = async (slug: string) => {
    try {
      await deleteDoc(doc(db, 'catalogApps', slug));
      setStatusMsg(`Deleted catalog override "${slug}".`);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `catalogApps/${slug}`);
    }
  };

  const handleSubmissionStatus = async (
    id: string,
    status: 'open' | 'reviewed' | 'resolved'
  ) => {
    try {
      await updateDoc(doc(db, 'submissions', id), { status });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `submissions/${id}`);
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'submissions', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `submissions/${id}`);
    }
  };

  if (loading) {
    return <div className="skeleton" style={{ height: 220, borderRadius: 20 }} />;
  }

  if (!user) {
    return (
      <div className={styles.gate}>
        <ShieldCheck size={36} style={{ color: 'var(--accent-primary)' }} />
        <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>APK-X Admin Console</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 440, fontSize: '0.94rem' }}>
          Sign in with your verified administrator Google account to manage catalog releases and
          review incoming app requests, feedback, and DMCA notices.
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

  if (!isAdmin) {
    return (
      <div className={styles.gate}>
        <ShieldAlert size={36} style={{ color: 'var(--danger-color)' }} />
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Access restricted</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 460 }}>
          Signed in as <strong>{user.email}</strong>. This account does not have administrator
          permissions for APK-X.
        </p>
        <button type="button" onClick={() => void signOutUser()} className="btn btn-secondary">
          <LogOut size={16} /> Sign out
        </button>
      </div>
    );
  }

  return (
    <div className={styles.shell}>
      <div className={styles.topbar}>
        <div>
          <strong style={{ fontSize: '0.95rem' }}>Signed in as {user.email}</strong>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {apps.length} managed entries · {submissions.filter((s) => s.status === 'open').length}{' '}
            open tickets
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className={styles.tabs}>
            <button
              type="button"
              onClick={() => setTab('apps')}
              className={`${styles.tabBtn} ${tab === 'apps' ? styles.tabActive : ''}`}
            >
              <Plus size={14} style={{ display: 'inline', marginRight: 4 }} />
              Catalog Apps ({apps.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('submissions')}
              className={`${styles.tabBtn} ${tab === 'submissions' ? styles.tabActive : ''}`}
            >
              <Inbox size={14} style={{ display: 'inline', marginRight: 4 }} />
              Inbox ({submissions.length})
            </button>
          </div>
          <button type="button" onClick={() => void signOutUser()} className="btn btn-secondary">
            <LogOut size={15} /> Sign out
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '12px 16px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--accent-soft)',
            color: 'var(--accent-text)',
            fontWeight: 600,
            fontSize: '0.9rem',
          }}
        >
          <CheckCircle2 size={16} />
          <span>{statusMsg}</span>
        </div>
      )}

      {tab === 'apps' ? (
        <>
          <form onSubmit={handleSaveApp} className={styles.panel}>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Add / Update Catalog Release</h2>
            <div className={styles.grid2}>
              <label className={styles.field}>
                <span className={styles.label}>Title</span>
                <input name="title" required maxLength={100} className={styles.input} placeholder="Drift Horizon Online" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>URL Slug</span>
                <input name="slug" required maxLength={80} className={styles.input} placeholder="drift-horizon-online" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Type</span>
                <select name="kind" className={styles.select} defaultValue="game">
                  <option value="game">Game</option>
                  <option value="app">App</option>
                </select>
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Package Name</span>
                <input name="packageName" required maxLength={120} className={styles.input} placeholder="com.studio.game" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Category Slug</span>
                <input name="categorySlug" required defaultValue="action" maxLength={48} className={styles.input} placeholder="action, race, tools..." />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Version</span>
                <input name="version" required maxLength={32} className={styles.input} placeholder="4.13.0" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>File Size Label</span>
                <input name="sizeLabel" required maxLength={24} className={styles.input} placeholder="142.5 MB" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Min Android / Format</span>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  <input name="minAndroid" required defaultValue="8.0" maxLength={16} className={styles.input} placeholder="8.0" />
                  <select name="format" className={styles.select} defaultValue="APK">
                    <option value="APK">APK</option>
                    <option value="XAPK">XAPK</option>
                    <option value="APKS">APKS</option>
                  </select>
                </div>
              </label>
              <label className={styles.field}>
                <span className={styles.label}>MOD Label (optional)</span>
                <input name="modLabel" maxLength={64} className={styles.input} placeholder="MOD, Unlimited Money" />
              </label>
              <label className={styles.field}>
                <span className={styles.label}>Icon Path</span>
                <input name="iconUrl" defaultValue="/images/icons/drift-horizon.jpg" maxLength={240} className={styles.input} />
              </label>
            </div>

            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', fontSize: '0.9rem' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" name="isMod" defaultChecked /> MOD Release
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <input type="checkbox" name="isOffline" defaultChecked /> Offline Playable
              </label>
            </div>

            <label className={styles.field}>
              <span className={styles.label}>Tagline (optional)</span>
              <input name="tagline" maxLength={160} className={styles.input} placeholder="Short summary shown in lists and llms.txt" />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Short SEO Description</span>
              <textarea name="shortDescription" maxLength={320} className={styles.textarea} placeholder="Meta description under 160 characters..." />
            </label>
            <label className={styles.field}>
              <span className={styles.label}>Release Changelog</span>
              <textarea name="changelog" maxLength={500} className={styles.textarea} placeholder="What changed in this version?" />
            </label>

            <div>
              <button type="submit" disabled={saving} className="btn btn-primary btn-lg">
                <Plus size={16} />
                {saving ? 'Saving…' : 'Save Release to Firestore'}
              </button>
            </div>
          </form>

          <div className={styles.panel}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Managed Releases ({apps.length})</h2>
            {apps.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No custom Firestore releases created yet. Add one above to test live persistence.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {apps.map((item) => (
                  <div key={item.slug} className={styles.listCard}>
                    <div>
                      <strong>{item.title}</strong>{' '}
                      <span className="badge badge-accent mono">v{item.version}</span>{' '}
                      {item.isMod && <span className="badge badge-mod">MOD</span>}
                      <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        /{item.kind}/{item.slug} · {item.packageName} · {item.sizeLabel} · {item.format}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleDeleteApp(item.slug)}
                      className="btn btn-secondary"
                      style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className={styles.panel}>
          <h2 style={{ fontSize: '1.15rem', fontWeight: 800 }}>
            Requests, Feedback &amp; DMCA Queue
          </h2>
          {submissions.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No submissions yet. Requests from /request-app, /feedback, and /dmca appear here in
              real time.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {submissions.map((sub) => (
                <div key={sub.id} className={styles.listCard} style={{ alignItems: 'flex-start' }}>
                  <div style={{ flex: 1, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 4 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                      <span className={sub.kind === 'dmca' ? 'badge badge-mod' : 'badge badge-accent'}>
                        {sub.kind}
                      </span>
                      <span className="badge badge-neutral">{sub.status}</span>
                      <strong>{sub.subject}</strong>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      From {sub.name} ({sub.email})
                      {sub.accountEmail && sub.accountEmail !== sub.email
                        ? ` · Verified account: ${sub.accountEmail}`
                        : sub.accountEmail
                        ? ' · Verified Google email'
                        : ''}
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                      {sub.details}
                    </p>
                    {sub.targetUrl && (
                      <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--accent-text)' }}>
                        {sub.targetUrl}
                      </span>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <select
                      aria-label={`Update status for ${sub.subject}`}
                      className={styles.select}
                      value={sub.status}
                      onChange={(e) =>
                        void handleSubmissionStatus(
                          sub.id,
                          e.target.value as 'open' | 'reviewed' | 'resolved'
                        )
                      }
                      style={{ width: 'auto' }}
                    >
                      <option value="open">Open</option>
                      <option value="reviewed">Reviewed</option>
                      <option value="resolved">Resolved</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void handleDeleteSubmission(sub.id)}
                      className="btn btn-secondary"
                      aria-label={`Delete ${sub.subject}`}
                      style={{ padding: '7px 10px' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
