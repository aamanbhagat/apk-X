import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo/config';
import styles from './SiteFooter.module.css';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brand}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="" width={28} height={28} style={{ borderRadius: 8 }} />
              <span>{SITE_CONFIG.name}</span>
            </Link>
            <p className={styles.desc}>
              A fast, curated catalog of open-source Android APKs, official Google Play listings,
              and free Windows/macOS/Linux PC software with version histories.
            </p>
          </div>

          <div>
            <h2 className={styles.colHeading}>Catalog</h2>
            <ul className={styles.linkList}>
              <li><Link href="/games" className={styles.link}>All Android Games</Link></li>
              <li><Link href="/apps" className={styles.link}>All Android Apps</Link></li>
              <li><Link href="/pc-apps" className={styles.link}>PC Apps &amp; Software</Link></li>
              <li><Link href="/mods" className={styles.link}>Direct Open-Source APKs</Link></li>
              <li><Link href="/updates" className={styles.link}>Latest Updates</Link></li>
              <li><Link href="/collections" className={styles.link}>Curated Collections</Link></li>
              <li><Link href="/saved" className={styles.link}>Saved Watchlist</Link></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Resources</h2>
            <ul className={styles.linkList}>
              <li><Link href="/guides/how-to-install-apk-xapk-obb" className={styles.link}>Install APK / XAPK Guide</Link></li>
              <li><Link href="/guides" className={styles.link}>All Guides &amp; Tips</Link></li>
              <li><Link href="/news" className={styles.link}>Android News</Link></li>
              <li><Link href="/faq" className={styles.link}>FAQ &amp; Help</Link></li>
              <li><Link href="/request-app" className={styles.link}>Request an App</Link></li>
            </ul>
          </div>

          <div>
            <h2 className={styles.colHeading}>Trust &amp; Legal</h2>
            <ul className={styles.linkList}>
              <li><Link href="/dmca" className={styles.link}>DMCA Policy</Link></li>
              <li><Link href="/privacy" className={styles.link}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={styles.link}>Terms of Service</Link></li>
              <li><Link href="/feedback" className={styles.link}>Feedback &amp; Contact</Link></li>
              <li><Link href="/feed.xml" className={styles.link}>RSS Feed</Link></li>
              <li><Link href="/admin" className={styles.link}>Admin CMS</Link></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {year} {SITE_CONFIG.name}. All product names and trademarks belong to their respective owners.</p>
          <div className={styles.bottomLinks}>
            <Link href="/dmca">DMCA</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/sitemap.xml">Sitemap</Link>
            <Link href="/llms.txt">llms.txt</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
