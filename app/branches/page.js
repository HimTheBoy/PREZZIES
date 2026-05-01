'use client';

import { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  NavigationArrow,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import branches from '@/data/branches.json';
import styles from './page.module.css';

export default function BranchesPage() {
  const { t, locale } = useLanguage();
  const [activeBranch, setActiveBranch] = useState(branches[0]);

  const mapQuery = `${activeBranch.name}, ${activeBranch.address}, Egypt`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    mapQuery
  )}&z=15&output=embed`;

  return (
    <main className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>{t('branches.title')}</h1>
        <p className={styles.subtitle}>
          {locale === 'ar'
            ? 'قم بزيارة أقرب فرع لتجربة منتجاتنا'
            : 'Visit your nearest branch to experience our products'}
        </p>

        <div className={styles.grid}>
          {/* Branch list */}
          <div className={styles.branchList}>
            {branches.map((branch) => {
              const name = locale === 'ar' ? branch.nameAr : branch.name;
              const address =
                locale === 'ar' ? branch.addressAr : branch.address;
              const hours = locale === 'ar' ? branch.hoursAr : branch.hours;

              return (
                <div
                  key={branch.id}
                  className={`${styles.branchCard} ${activeBranch.id === branch.id ? styles.branchCardActive : ''}`}
                  onClick={() => setActiveBranch(branch)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === 'Enter' && setActiveBranch(branch)
                  }
                >
                  <h3 className={styles.branchName}>
                    <MapPin size={18} weight="fill" />
                    {name}
                    <span className={styles.statusDot} title="Open" />
                  </h3>

                  <div className={styles.branchDetail}>
                    <MapPin size={14} weight="regular" />
                    <span>{address}</span>
                  </div>

                  <div className={styles.branchDetail}>
                    <Phone size={14} weight="regular" />
                    <span dir="ltr">{branch.phone}</span>
                  </div>

                  <div className={styles.branchDetail}>
                    <Clock size={14} weight="regular" />
                    <span>{hours}</span>
                  </div>

                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.directionsBtn}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <NavigationArrow size={14} weight="bold" />
                    {t('branches.getDirections')}
                  </a>
                </div>
              );
            })}
          </div>

          {/* Map */}
          <div className={styles.mapContainer}>
            <iframe
              title={
                locale === 'ar'
                  ? `خريطة ${activeBranch.nameAr}`
                  : `${activeBranch.name} map`
              }
              src={mapSrc}
              className={styles.mapIframe}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />

            <a
              href={activeBranch.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.openInMaps}
            >
              <NavigationArrow size={14} weight="bold" />
              {locale === 'ar' ? 'افتح في خرائط جوجل' : 'Open in Google Maps'}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
