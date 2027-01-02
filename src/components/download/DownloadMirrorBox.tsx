'use client';

import { Check, Copy, Download, ExternalLink, ShieldCheck, Zap } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { AppVersion, MirrorLink } from '@/types/catalog';
import styles from './DownloadMirrorBox.module.css';

interface DownloadMirrorBoxProps {
  title: string;
  packageName: string;
  version: AppVersion;
  verificationUrl?: string;
}

export function DownloadMirrorBox({
  title,
  packageName,
  version,
  verificationUrl,
}: DownloadMirrorBoxProps) {
  const allMirrors: MirrorLink[] = useMemo(() => {
    const list = [...version.mirrorUrls];
    if (version.driveMirrorUrl) {
      list.splice(1, 0, {
        id: `gdrive-${version.versionCode}`,
        label: 'Google Drive Mirror (Public Link)',
        region: 'Google Drive Backup',
        speed: 'fast',
        url: version.driveMirrorUrl,
        note: 'Verified open-source backup mirror',
        kind: 'google-drive',
      });
    }
    return list;
  }, [version]);

  const [selectedMirrorId, setSelectedMirrorId] = useState(allMirrors[0]?.id ?? '');
  const [copied, setCopied] = useState(false);
  const [installTab, setInstallTab] = useState<'apk' | 'xapk'>(
    version.hasObb || version.format === 'XAPK' || version.format === 'APKS' ? 'xapk' : 'apk'
  );

  const activeMirror = allMirrors.find((m) => m.id === selectedMirrorId) ?? allMirrors[0];
  const isOfficialStore = version.format === 'PLAY' || activeMirror?.kind === 'official-store';
  const isPc = ['EXE', 'MSI', 'ZIP', 'DMG', 'APPIMAGE', 'WEB'].includes(version.format);
  const isExternalLink = Boolean(activeMirror?.url && /^https?:\/\//.test(activeMirror.url));

  const handleCopyHash = async () => {
    if (!version.sha256) return;
    try {
      await navigator.clipboard.writeText(version.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buttonLabel = isOfficialStore
    ? 'Open Official Google Play Store'
    : activeMirror?.kind === 'google-drive'
      ? `Download via Google Drive (${version.sizeLabel})`
      : activeMirror?.kind === 'official-download'
        ? 'Open Official Download Page'
        : activeMirror?.kind === 'source'
          ? 'Open Official Source & Release Page'
          : isPc && version.sizeBytes > 0
            ? `Download ${version.format} (${version.sizeLabel})`
            : `Download ${version.format} (${version.sizeLabel})`;

  return (
    <div className={styles.card}>
      <div className={styles.notice}>
        <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
        <span>
          <strong>Verified release:</strong> <span className="mono">{packageName}</span> ·{' '}
          {version.format === 'PLAY' ? 'Google Play' : version.format} ·{' '}
          <span className="mono">{version.architecture}</span> ·{' '}
          {isPc ? version.minAndroid : `Android ${version.minAndroid}+ required.`}
        </span>
      </div>

      <div>
        <h2 style={{ fontSize: '1.05rem', marginBottom: 10 }}>
          {isOfficialStore ? 'Official Download Source' : 'Select Download Mirror'}
        </h2>
        <div className={styles.mirrorList} role="radiogroup" aria-label="Download mirrors">
          {allMirrors.map((mirror) => {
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
                  {mirror.kind === 'google-drive'
                    ? 'Drive'
                    : mirror.kind === 'official-store' || mirror.kind === 'official-download'
                      ? 'Official'
                      : mirror.speed === 'fast'
                        ? 'Direct'
                        : 'Upstream'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.downloadRow}>
        {isExternalLink && activeMirror ? (
          <a
            id="download-start-btn"
            href={activeMirror.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            {isOfficialStore || activeMirror.kind === 'source' || activeMirror.kind === 'official-download' ? (
              <ExternalLink size={18} />
            ) : (
              <Download size={18} />
            )}
            {buttonLabel}
          </a>
        ) : (
          <span className="badge badge-neutral">Link unavailable</span>
        )}
        <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
          {isOfficialStore
            ? 'Official signature · Play Protect'
            : isPc
              ? 'Official publisher link · Zero bundled ads'
              : 'Direct link · No signup · No root'}{' '}
          ·{' '}
          <a href="/feedback" style={{ color: 'var(--accent-text)', textDecoration: 'underline' }}>
            Report broken link
          </a>
        </span>
      </div>

      {version.sha256 ? (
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
      ) : verificationUrl ? (
        <div className={styles.hashBox}>
          <div className={styles.hashLabel}>
            <span>Signature &amp; Source Verification</span>
            <a
              href={verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--accent-text)', fontWeight: 600 }}
            >
              Verify upstream →
            </a>
          </div>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {title} is served directly from its official upstream publisher without repackaging or
            modification.
          </div>
        </div>
      ) : null}

      {!isOfficialStore && (
        <div>
          <div className={styles.tabs} role="tablist" aria-label="Installation format instructions">
            <button
              type="button"
              role="tab"
              aria-selected={installTab === 'apk'}
              onClick={() => setInstallTab('apk')}
              className={`${styles.tabBtn} ${installTab === 'apk' ? styles.tabActive : ''}`}
            >
              {isPc ? 'Desktop Install Guide' : 'Standard APK'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={installTab === 'xapk'}
              onClick={() => setInstallTab('xapk')}
              className={`${styles.tabBtn} ${installTab === 'xapk' ? styles.tabActive : ''}`}
            >
              Previous Version / Updates
            </button>
          </div>

          {isPc ? (
            installTab === 'apk' ? (
              <ol className={styles.tabBody} style={{ marginTop: 12 }}>
                <li>Download the official installer from the mirror above (Windows x64 <code className="mono">.{version.format.toLowerCase()}</code> or official macOS/Linux build).</li>
                <li>Run the installer and follow the setup prompts. Verify the publisher signature when prompted by Windows SmartScreen.</li>
                <li>Launch {title} from your Start menu, Applications folder, or launcher.</li>
              </ol>
            ) : (
              <ol className={styles.tabBody} style={{ marginTop: 12 }}>
                <li>To update, run the newer installer directly over your existing installation to keep settings and user data intact.</li>
                <li>To roll back to a previous release, pick an older version on the download page and check the GitHub Releases page for matching checksums.</li>
              </ol>
            )
          ) : installTab === 'apk' ? (
            <ol className={styles.tabBody} style={{ marginTop: 12 }}>
              <li>Tap the downloaded <code className="mono">.apk</code> file from your browser notification or Downloads folder.</li>
              <li>If prompted, allow <strong>Install unknown apps</strong> for your browser or file manager.</li>
              <li>Tap <strong>Install</strong> (or <strong>Update</strong> to preserve existing app data).</li>
            </ol>
          ) : (
            <ol className={styles.tabBody} style={{ marginTop: 12 }}>
              <li>To update safely, install the newer APK directly over your existing version without uninstalling first.</li>
              <li>To downgrade to an older version, back up your app data first and uninstall the newer build before installing the archived APK.</li>
            </ol>
          )}
        </div>
      )}
    </div>
  );
}
