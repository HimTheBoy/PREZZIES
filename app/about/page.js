'use client';

import {
  ShieldCheck,
  Heart,
  UsersThree,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function AboutPage() {
  const { t } = useLanguage();

  const values = [
    {
      icon: <ShieldCheck size={24} weight="duotone" />,
      name: t('about.value1'),
      desc: t('about.value1Desc'),
    },
    {
      icon: <Heart size={24} weight="duotone" />,
      name: t('about.value2'),
      desc: t('about.value2Desc'),
    },
    {
      icon: <UsersThree size={24} weight="duotone" />,
      name: t('about.value3'),
      desc: t('about.value3Desc'),
    },
  ];

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Hero */}
        <div className={styles.hero}>
          <h1 className={styles.title}>
            {t('about.title').split(' ').slice(0, -1).join(' ')}{' '}
            <span className={styles.titleAccent}>
              {t('about.title').split(' ').pop()}
            </span>
          </h1>
          <p className={styles.heroText}>{t('about.storyText')}</p>
        </div>

        {/* Mission */}
        <div className={styles.sectionAlt}>
          <span className={styles.sectionLabel}>{t('about.mission')}</span>
          <h2 className={styles.sectionTitle}>{t('about.mission')}</h2>
          <p className={styles.sectionText}>{t('about.missionText')}</p>
        </div>

        {/* Stats */}
        <div className={styles.statsGrid}>
          <div>
            <div className={styles.statValue}>3</div>
            <div className={styles.statLabel}>Branches</div>
          </div>
          <div>
            <div className={styles.statValue}>5K+</div>
            <div className={styles.statLabel}>Happy Customers</div>
          </div>
          <div>
            <div className={styles.statValue}>100%</div>
            <div className={styles.statLabel}>Authentic</div>
          </div>
          <div>
            <div className={styles.statValue}>12+</div>
            <div className={styles.statLabel}>Premium Brands</div>
          </div>
        </div>

        {/* Values */}
        <section className={styles.section}>
          <span className={styles.sectionLabel}>{t('about.values')}</span>
          <h2 className={styles.sectionTitle}>{t('about.values')}</h2>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3 className={styles.valueName}>{v.name}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
