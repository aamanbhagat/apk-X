'use client';

import { Gamepad2, Home, LayoutGrid, Monitor, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './MobileBottomNav.module.css';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Home, match: (p: string) => p === '/' },
  {
    href: '/games',
    label: 'Games',
    icon: Gamepad2,
    match: (p: string) => p.startsWith('/games') || p.startsWith('/game/'),
  },
  {
    href: '/apps',
    label: 'Apps',
    icon: LayoutGrid,
    match: (p: string) => p.startsWith('/apps') || p.startsWith('/app/'),
  },
  {
    href: '/pc-apps',
    label: 'PC',
    icon: Monitor,
    match: (p: string) => p.startsWith('/pc-apps') || p.startsWith('/pc/'),
  },
  {
    href: '/updates',
    label: 'Updates',
    icon: RefreshCw,
    match: (p: string) => p.startsWith('/updates'),
  },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  // Hide bottom nav on /admin or detail pages? Keep visible except /admin so navigation is effortless.
  if (pathname.startsWith('/admin')) return null;

  return (
    <nav className={styles.nav} aria-label="Mobile quick navigation">
      {NAV_ITEMS.map(({ href, label, icon: Icon, match }) => {
        const active = match(pathname);
        return (
          <Link
            key={href}
            href={href}
            className={`${styles.item} ${active ? styles.active : ''}`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={active ? 2.4 : 2} />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
