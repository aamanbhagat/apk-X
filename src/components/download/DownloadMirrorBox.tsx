'use client';

import { Check, Copy, Download, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';
import type { AppVersion } from '@/types/catalog';
import styles from './DownloadMirrorBox.module.css';

interface DownloadMirrorBoxProps {
  title: string;
  packageName: string;
  version: AppVersion;
}

export function DownloadMirrorBox({ title, packageName, version }: DownloadMirrorBoxProps) {
  const [selectedMirrorId, setSelectedMirrorId] = useState(version.mirrorUrls[0]?.id ?? '');
  const [copied, setCopied] = useState(false);
  const [installTab, setInstallTab] = useState<'apk' | 'xapk'>(version.hasObb || version.format !== 'APK' ? 'xapk' : 'apk');
  const [startedMsg, setStartedMsg] = useState<string | null>(null);

  const activeMirror = version.mirrorUrls.find((m) => m.id === selectedMirrorId) ?? version.mirrorUrls[0];

  const handleCopyHash = async () => {
    try {
      await navigator.clipboard.writeText(version.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDemoDownload = () => {
    setStartedMsg(
      `Demo catalog mode: "${title} v${version.version}.${version.format.toLowerCase()}" selected via ${activeMirror?.label ?? 'Primary Mirror'}. No executable binary is hosted in this showcase repo.`
    );
  };

  return (
    <div className={styles.card}>
      <div className={styles.notice}>
        <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Package verified:</strong> <span className="mono">{packageName}</span> ·{' '}
          {version.format} · <span className="mono">{version.architecture}</span> · Android{' '}
          {version.minAndroid}+ required.
        </span>
      </div>

      <div>
        <h2 style={{ fontSize: '1.05rem', marginBottom: 10 }}>Select Download Mirror</h2>
        <div className={styles.mirrorList} role="radiogroup" aria-label="Download mirrors">
          {version.mirrorUrls.map((mirror) => {
            const active = mirror.id === activeMirror?.id;
            return (
              <button
                key={mirror.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelectedMirrorId(mirror.id)}
                className={`${styles.mirrorBtn} ${active ? styles.mirrorActive : ''}`}
              >
                <div>
                  <div className={styles.mirrorTitle}>{mirror.label}</div>
                  <div className={styles.mirrorMeta}>
                    {mirror.region}
                    {mirror.note ? ` · ${mirror.note}` : ''}
                  </div>
                </div>
                <span className={mirror.speed === 'fast' ? 'badge badge-accent' : 'badge badge-neutral'}>
                  {mirror.speed === 'fast' && <Zap size={11} />}
                  {mirror.speed === 'fast' ? 'Fast' : 'Standard'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.downloadRow}>
        <button
          id="download-start-btn"
          type="button"
          onClick={handleDemoDownload}
          className="btn btn-primary btn-lg"
        >
          <Download size={18} />
          Download {version.format} ({version.sizeLabel})
        </button>
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          Direct link · No signup · No root ·{' '}
          <a href="/feedback" style={{ color: 'var(--accent-text)', textDecoration: 'underline' }}>
            Report broken link
          </a>
        </span>
      </div>

      {startedMsg && (
        <div className={styles.toast} role="status">
          {startedMsg}
        </div>
      )}

      <div className={styles.hashBox}>
        <div className={styles.hashLabel}>
          <span>SHA-256 Checksum</span>
          <button
            type="button"
            onClick={handleCopyHash}
            className="btn btn-ghost"
            style={{ padding: '4px 10px', fontSize: '0.76rem' }}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy hash'}
          </button>
        </div>
        <div className={styles.hashValue}>{version.sha256}</div>
      </div>

      <div>
        <div className={styles.tabs} role="tablist" aria-label="Installation format instructions">
          <button
            type="button"
            role="tab"
            aria-selected={installTab === 'apk'}
            onClick={() => setInstallTab('apk')}
            className={`${styles.tabBtn} ${installTab === 'apk' ? styles.tabActive : ''}`}
          >
            Standard APK
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={installTab === 'xapk'}
            onClick={() => setInstallTab('xapk')}
            className={`${styles.tabBtn} ${installTab === 'xapk' ? styles.tabActive : ''}`}
          >
            XAPK / APKS / OBB
          </button>
        </div>

        {installTab === 'apk' ? (
          <ol className={styles.tabBody} style={{ marginTop: 12 }}>
            <li>Tap the downloaded <code className="mono">.apk</code> file from your browser notification or Downloads folder.</li>
            <li>If prompted, allow <strong>Install unknown apps</strong> for your browser or file manager.</li>
            <li>Tap <strong>Install</strong> (or <strong>Update</strong> to keep existing progress safely).</li>
          </ol>
        ) : (
          <ol className={styles.tabBody} style={{ marginTop: 12 }}>
            <li>Open the downloaded <code className="mono">.xapk</code> or <code className="mono">.apks</code> bundle using an installer such as Nova Files.</li>
            <li>Grant package installation permission when Android asks.</li>
            <li>The installer automatically merges split APKs and extracts OBB assets into <code className="mono">Android/obb</code>.</li>
          </ol>
        )}
      </div>
    </div>
  );
}
