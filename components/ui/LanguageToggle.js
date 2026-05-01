'use client';

import { useLanguage } from '@/context/LanguageContext';
import styles from './LanguageToggle.module.css';

export default function LanguageToggle() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className={styles.toggle} role="radiogroup" aria-label="Language">
      <button
        className={`${styles.option} ${locale === 'en' ? styles.optionActive : ''}`}
        onClick={() => setLocale('en')}
        role="radio"
        aria-checked={locale === 'en'}
        id="lang-en"
      >
        EN
      </button>
      <button
        className={`${styles.option} ${locale === 'ar' ? styles.optionActive : ''}`}
        onClick={() => setLocale('ar')}
        role="radio"
        aria-checked={locale === 'ar'}
        id="lang-ar"
      >
        عربي
      </button>
    </div>
  );
}
