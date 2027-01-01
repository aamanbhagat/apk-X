import { ArrowRight, CheckCircle2, Search, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Featured catalog">
      <div className={styles.intro}>
        <h1 className={styles.title}>Android games &amp; apps, verified and fast.</h1>
        <p className={styles.subtitle}>
          Download the latest APK, XAPK, and MOD releases with transparent SHA-256 checksums,
          multi-mirror links, and zero-clutter install guides.
        </p>

        <form action="/search" method="GET" className={styles.searchForm} role="search">
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
          <label htmlFor="hero-search-input" className="sr-only">
            Search Android games and apps
          </label>
          <input
            id="hero-search-input"
            name="q"
            type="search"
            placeholder="Search games, apps, or MOD features…"
            className={styles.searchInput}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        <div className={styles.quickRow}>
          <span>Trending:</span>
          <Link href="/mods" className={styles.quickChip}>MOD Games</Link>
          <Link href="/games/race" className={styles.quickChip}>Racing</Link>
          <Link href="/games/action" className={styles.quickChip}>Action</Link>
          <Link href="/apps/tools" className={styles.quickChip}>Tools</Link>
          <Link href="/apps/file-managers" className={styles.quickChip}>XAPK Installer</Link>
        </div>

        <div className={styles.trustStrip}>
          <span className={styles.trustItem}>
            <ShieldCheck size={16} style={{ color: 'var(--accent-primary)' }} /> SHA-256 verified
          </span>
          <span className={styles.trustItem}>
            <Zap size={16} style={{ color: 'var(--accent-primary)' }} /> Global fast mirrors
          </span>
          <span className={styles.trustItem}>
            <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)' }} /> No root required
          </span>
        </div>
      </div>

      <div className={styles.banners}>
        <Link href="/mods" className={styles.bannerCard}>
          <Image
            src="/images/banners/hero-games.jpg"
            alt="Explore MOD games and latest Android releases"
            fill
            priority
            sizes="(max-width: 959px) 100vw, 45vw"
            className={styles.bannerImg}
          />
          <div className={styles.bannerOverlay} />
          <div className={styles.bannerContent}>
            <div>
              <div className={styles.bannerTitle}>Games &amp; MOD Catalog</div>
              <p className={styles.bannerDesc}>17 genres · Offline hits, racing, action &amp; unlocked builds</p>
            </div>
            <span className={styles.bannerArrow} aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </div>
        </Link>

        <Link href="/apps" className={styles.bannerCard}>
          <Image
            src="/images/banners/hero-apps.jpg"
            alt="Browse essential Android apps, editors and utilities"
            fill
            priority
            sizes="(max-width: 959px) 100vw, 45vw"
            className={styles.bannerImg}
          />
          <div className={styles.bannerOverlay} />
          <div className={styles.bannerContent}>
            <div>
              <div className={styles.bannerTitle}>Essential Android Apps</div>
              <p className={styles.bannerDesc}>16 categories · Video editors, VPNs, launchers &amp; file tools</p>
            </div>
            <span className={styles.bannerArrow} aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
