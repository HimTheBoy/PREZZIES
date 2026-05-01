'use client';

import Link from 'next/link';
import {
  InstagramLogo,
  FacebookLogo,
  TiktokLogo,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import categories from '@/data/categories.json';
import styles from './Footer.module.css';

const ICON_MAP = { InstagramLogo, FacebookLogo, TiktokLogo, WhatsappLogo };

export default function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer className={styles.footer} id="site-footer">
      <div className="container">
        <div className={styles.footerGrid}>
          {/* Brand column */}
          <div className={styles.footerBrand}>
            <span className={styles.footerLogo}>{t('brand')}</span>
            <p className={styles.footerDesc}>{t('footer.about')}</p>
            <div className={styles.socialLinks}>
              {SOCIAL_LINKS.map((social) => {
                const Icon = ICON_MAP[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    className={styles.socialLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                  >
                    <Icon size={20} weight="light" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className={styles.footerHeading}>{t('footer.quickLinks')}</h3>
            <nav className={styles.footerLinks}>
              {FOOTER_LINKS.map((link) => (
                <Link key={link.key} href={link.href} className={styles.footerLink}>
                  {t(link.key)}
                </Link>
              ))}
            </nav>
          </div>

          {/* Categories */}
          <div>
            <h3 className={styles.footerHeading}>{t('footer.categories')}</h3>
            <nav className={styles.footerLinks}>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/category/${cat.slug}`}
                  className={styles.footerLink}
                >
                  {locale === 'ar' ? cat.nameAr : cat.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className={styles.footerHeading}>{t('footer.followUs')}</h3>
            <nav className={styles.footerLinks}>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  className={styles.footerLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <span>{t('footer.copyright')}</span>
          <span>{t('tagline')}</span>
        </div>
      </div>
    </footer>
  );
}
