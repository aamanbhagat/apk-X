'use client';

import { ChevronDown, Menu, Search, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { CommandSearchModal } from '@/components/search/CommandSearchModal';
import type { Category } from '@/types/catalog';
import styles from './SiteHeader.module.css';

interface HeaderClientProps {
  gameCategories: Category[];
  appCategories: Category[];
  pcCategories: Category[];
}

export function HeaderClient({ gameCategories, appCategories, pcCategories }: HeaderClientProps) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<'games' | 'apps' | 'pc' | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Global Cmd/Ctrl + K and "/" keyboard shortcut
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpenMenu(null);
    setDrawerOpen(false);
  }

  return (
    <>
      <header className={styles.header}>
        <div className={`container ${styles.inner}`}>
          <Link href="/" className={styles.brand} aria-label="APK-X Home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={32} height={32} className={styles.brandMark} />
            <span>APK-X</span>
          </Link>

          <nav className={styles.nav} aria-label="Primary navigation">
            <div
              className={styles.navItemWrap}
              onMouseEnter={() => setOpenMenu('games')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/games"
                className={`${styles.navLink} ${pathname.startsWith('/games') || pathname.startsWith('/game/') ? styles.navLinkActive : ''}`}
                aria-expanded={openMenu === 'games'}
              >
                Games <ChevronDown size={14} />
              </Link>
              {openMenu === 'games' && (
                <div className={styles.megaMenu}>
                  <div className={styles.megaHeader}>
                    <span>Game Genres</span>
                    <Link href="/games" className={styles.megaAllLink}>
                      Browse all games →
                    </Link>
                  </div>
                  <div className={styles.megaGrid}>
                    {gameCategories.map((cat) => (
                      <Link key={cat.slug} href={`/games/${cat.slug}`} className={styles.megaLink}>
                        <span>{cat.name}</span>
                        <span className={styles.megaCount}>{cat.baseCatalogCount}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className={styles.navItemWrap}
              onMouseEnter={() => setOpenMenu('apps')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/apps"
                className={`${styles.navLink} ${pathname.startsWith('/apps') || pathname.startsWith('/app/') ? styles.navLinkActive : ''}`}
                aria-expanded={openMenu === 'apps'}
              >
                Apps <ChevronDown size={14} />
              </Link>
              {openMenu === 'apps' && (
                <div className={styles.megaMenu}>
                  <div className={styles.megaHeader}>
                    <span>App Categories</span>
                    <Link href="/apps" className={styles.megaAllLink}>
                      Browse all apps →
                    </Link>
                  </div>
                  <div className={styles.megaGrid}>
                    {appCategories.map((cat) => (
                      <Link key={cat.slug} href={`/apps/${cat.slug}`} className={styles.megaLink}>
                        <span>{cat.name}</span>
                        <span className={styles.megaCount}>{cat.baseCatalogCount}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div
              className={styles.navItemWrap}
              onMouseEnter={() => setOpenMenu('pc')}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/pc-apps"
                className={`${styles.navLink} ${pathname.startsWith('/pc-apps') || pathname.startsWith('/pc/') ? styles.navLinkActive : ''}`}
                aria-expanded={openMenu === 'pc'}
              >
                PC Apps <ChevronDown size={14} />
              </Link>
              {openMenu === 'pc' && (
                <div className={styles.megaMenu}>
                  <div className={styles.megaHeader}>
                    <span>PC Software</span>
                    <Link href="/pc-apps" className={styles.megaAllLink}>
                      Browse all PC apps →
                    </Link>
                  </div>
                  <div className={styles.megaGrid}>
                    {pcCategories.map((cat) => (
                      <Link key={cat.slug} href={`/pc-apps/${cat.slug}`} className={styles.megaLink}>
                        <span>{cat.name}</span>
                        <span className={styles.megaCount}>{cat.baseCatalogCount}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/mods"
              className={`${styles.navLink} ${pathname === '/mods' ? styles.navLinkActive : ''}`}
            >
              Direct APKs
            </Link>
            <Link
              href="/updates"
              className={`${styles.navLink} ${pathname.startsWith('/updates') ? styles.navLinkActive : ''}`}
            >
              Updates
            </Link>
            <Link
              href="/collections"
              className={`${styles.navLink} ${pathname.startsWith('/collections') ? styles.navLinkActive : ''}`}
            >
              Collections
            </Link>
            <Link
              href="/guides"
              className={`${styles.navLink} ${pathname.startsWith('/guides') ? styles.navLinkActive : ''}`}
            >
              Guides
            </Link>
            <Link
              href="/saved"
              className={`${styles.navLink} ${pathname === '/saved' ? styles.navLinkActive : ''}`}
            >
              Saved
            </Link>
          </nav>

          <div className={styles.actions}>
            <button
              id="header-search-trigger"
              type="button"
              onClick={() => setSearchOpen(true)}
              className={styles.searchTrigger}
              aria-label="Open quick search"
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Search size={16} />
                <span className={styles.searchLabel}>Search APKs…</span>
              </span>
              <span className={styles.searchKbd}>⌘K</span>
            </button>

            <button
              id="mobile-menu-trigger"
              type="button"
              onClick={() => setDrawerOpen(true)}
              className={`${styles.iconBtn} ${styles.mobileMenuBtn}`}
              aria-label="Open menu"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className={styles.drawerBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className={styles.drawerPanel}>
            <div className={styles.drawerTop}>
              <span className={styles.brand}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icon.svg" alt="" width={28} height={28} className={styles.brandMark} />
                <span>APK-X</span>
              </span>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.drawerGroup}>
              <Link href="/" className={styles.drawerLink}>Home</Link>
              <Link href="/games" className={styles.drawerLink}>All Games</Link>
              <Link href="/apps" className={styles.drawerLink}>All Apps</Link>
              <Link href="/pc-apps" className={styles.drawerLink}>PC Apps</Link>
              <Link href="/mods" className={styles.drawerLink}>Direct APKs</Link>
              <Link href="/updates" className={styles.drawerLink}>Latest Updates</Link>
              <Link href="/collections" className={styles.drawerLink}>Collections</Link>
              <Link href="/saved" className={styles.drawerLink}>Saved Watchlist</Link>
              <Link href="/guides" className={styles.drawerLink}>Install Guides</Link>
              <Link href="/news" className={styles.drawerLink}>News</Link>
              <Link href="/faq" className={styles.drawerLink}>FAQ</Link>
              <Link href="/request-app" className={styles.drawerLink}>Request an App</Link>
              <Link href="/admin" className={styles.drawerLink}>Admin CMS</Link>
            </div>

            <div className={styles.drawerGroup}>
              <div className={styles.drawerHeading}>Popular Game Genres</div>
              <div className={styles.drawerSubGrid}>
                {gameCategories.slice(0, 10).map((cat) => (
                  <Link key={cat.slug} href={`/games/${cat.slug}`} className={styles.drawerSubLink}>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className={styles.drawerGroup}>
              <div className={styles.drawerHeading}>Popular App Categories</div>
              <div className={styles.drawerSubGrid}>
                {appCategories.slice(0, 8).map((cat) => (
                  <Link key={cat.slug} href={`/apps/${cat.slug}`} className={styles.drawerSubLink}>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
