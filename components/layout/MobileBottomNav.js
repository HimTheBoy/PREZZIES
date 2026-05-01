'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, Sneaker, Star, MapPin, Tag } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { MOBILE_NAV_LINKS } from '@/lib/constants';
import styles from './MobileBottomNav.module.css';

const ICON_MAP = { House, Sneaker, Star, MapPin, Tag };

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <nav className={styles.mobileNav} aria-label="Mobile navigation" id="mobile-bottom-nav">
      <div className={styles.navItems}>
        {MOBILE_NAV_LINKS.map((link) => {
          const Icon = ICON_MAP[link.icon];
          const isActive = pathname === link.href || pathname.startsWith(link.href + '/');

          return (
            <Link
              key={link.key}
              href={link.href}
              className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={styles.iconWrap}>
                <Icon size={22} weight={isActive ? 'fill' : 'light'} />
              </span>
              <span>{t(link.key)}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
