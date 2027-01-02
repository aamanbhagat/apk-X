import { ArrowRight, CheckCircle2, Search, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Featured catalog">
      <div className={styles.intro}>
        <h1 className={styles.title}>Android games, apps &amp; PC software.</h1>
        <p className={styles.subtitle}>
          Explore direct open-source F-Droid APKs, official Google Play listings, and free
          Windows, macOS &amp; Linux PC apps with previous versions.
        </p>

        <form action="/search" method="GET" className={styles.searchForm} role="search">
          <Search size={18} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
          <label htmlFor="hero-search-input" className="sr-only">
            Search Android games, apps, and PC software
          </label>
          <input
            id="hero-search-input"
            name="q"
            type="search"
            placeholder="Search APKs, emulators, or PC apps…"
            className={styles.searchInput}
          />
          <button type="submit" className="btn btn-primary">
            Search
          </button>
        </form>

        <div className={styles.quickRow}>
          <span>Trending:</span>
          <Link href="/pc-apps" className={styles.quickChip}>PC Apps</Link>
          <Link href="/mods" className={styles.quickChip}>Direct APKs</Link>
          <Link href="/games/arcade" className={styles.quickChip}>Arcade</Link>
          <Link href="/apps/tools" className={styles.quickChip}>Tools</Link>
          <Link href="/apps/music-video" className={styles.quickChip}>Media</Link>
        </div>

        <div className={styles.trustStrip}>
          <span className={styles.trustItem}>
            <ShieldCheck size={16} style={{ color: 'var(--accent-primary)' }} /> Official sources
          </span>
          <span className={styles.trustItem}>
            <Zap size={16} style={{ color: 'var(--accent-primary)' }} /> Direct F-Droid APKs
          </span>
          <span className={styles.trustItem}>
            <CheckCircle2 size={16} style={{ color: 'var(--accent-primary)' }} /> Previous versions
          </span>
        </div>
      </div>

      <div className={styles.banners}>
        <Link href="/mods" className={styles.bannerCard}>
          <Image
            src="/images/banners/hero-games.jpg"
            alt="Explore open-source Android APKs and games"
            fill
            priority
            sizes="(max-width: 959px) 100vw, 45vw"
            className={styles.bannerImg}
          />
          <div className={styles.bannerOverlay} />
          <div className={styles.bannerContent}>
            <div>
              <div className={styles.bannerTitle}>Direct Open-Source APKs</div>
              <p className={styles.bannerDesc}>Verified F-Droid releases · Emulators, privacy tools &amp; older builds</p>
            </div>
            <span className={styles.bannerArrow} aria-hidden="true">
              <ArrowRight size={18} />
            </span>
          </div>
        </Link>

        <Link href="/apps" className={styles.bannerCard}>
          <Image
            src="/images/banners/hero-apps.jpg"
            alt="Browse essential Android apps, browsers and utilities"
            fill
            priority
            sizes="(max-width: 959px) 100vw, 45vw"
            className={styles.bannerImg}
          />
          <div className={styles.bannerOverlay} />
          <div className={styles.bannerContent}>
            <div>
              <div className={styles.bannerTitle}>Essential Android Apps</div>
              <p className={styles.bannerDesc}>Browsers, media players, note apps, maps &amp; file managers</p>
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
