'use client';

import { useState } from 'react';
import {
  Phone,
  Envelope,
  InstagramLogo,
  FacebookLogo,
  TiktokLogo,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './page.module.css';

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className={styles.page}>
        <div className="container">
          <div className={styles.successMsg}>
            <h2>✉️ Message Sent!</h2>
            <p>Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>{t('contact.title')}</h1>
        <p className={styles.subtitle}>{t('contact.subtitle')}</p>

        <div className={styles.grid}>
          {/* Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="contactName">
                  {t('contact.name')}
                </label>
                <input
                  id="contactName"
                  className={styles.input}
                  type="text"
                  required
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="contactEmail">
                  {t('contact.email')}
                </label>
                <input
                  id="contactEmail"
                  className={styles.input}
                  type="email"
                  required
                />
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="contactSubject">
                {t('contact.subject')}
              </label>
              <input
                id="contactSubject"
                className={styles.input}
                type="text"
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="contactMessage">
                {t('contact.message')}
              </label>
              <textarea
                id="contactMessage"
                className={styles.textarea}
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              {t('contact.send')}
            </button>
          </form>

          {/* Info */}
          <div className={styles.infoSection}>
            <div className={styles.infoCard}>
              <h3 className={styles.infoLabel}>{t('contact.info')}</h3>
              <div className={styles.infoItem}>
                <Phone size={16} weight="regular" />
                <span dir="ltr">+20 2 2271 0045</span>
              </div>
              <div className={styles.infoItem}>
                <Envelope size={16} weight="regular" />
                <span>hello@prezzies.eg</span>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h3 className={styles.infoLabel}>{t('contact.social')}</h3>
              <div className={styles.socialLinks}>
                <a
                  href="https://instagram.com/prezzies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Instagram"
                >
                  <InstagramLogo size={20} weight="regular" />
                </a>
                <a
                  href="https://facebook.com/prezzies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="Facebook"
                >
                  <FacebookLogo size={20} weight="regular" />
                </a>
                <a
                  href="https://tiktok.com/@prezzies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="TikTok"
                >
                  <TiktokLogo size={20} weight="regular" />
                </a>
                <a
                  href="https://wa.me/201234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label="WhatsApp"
                >
                  <WhatsappLogo size={20} weight="regular" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
