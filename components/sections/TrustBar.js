'use client';

import {
  ShieldCheck,
  Storefront,
  ArrowCounterClockwise,
  Truck,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { TRUST_BADGES } from '@/lib/constants';
import styles from './TrustBar.module.css';

const ICON_MAP = { ShieldCheck, Storefront, ArrowCounterClockwise, Truck };

export default function TrustBar() {
  const { t } = useLanguage();
  const containerRef = useScrollReveal();

  return (
    <section className={styles.trustBar} ref={containerRef} id="trust-bar">
      <div className="container">
        <div className={`${styles.grid} reveal-stagger`}>
          {TRUST_BADGES.map((badge) => {
            const Icon = ICON_MAP[badge.icon];
            return (
              <div key={badge.titleKey} className={`${styles.badge} reveal`}>
                <div className={styles.iconWrap}>
                  <Icon size={24} weight="light" />
                </div>
                <div>
                  <div className={styles.badgeTitle}>{t(badge.titleKey)}</div>
                  <div className={styles.badgeDesc}>{t(badge.descKey)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
