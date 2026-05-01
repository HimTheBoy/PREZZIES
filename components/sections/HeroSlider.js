'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import styles from './HeroSlider.module.css';

const SLIDES = [
  { image: '/images/hero/hero-1.png', key: 'slide1' },
  { image: '/images/hero/hero-2.png', key: 'slide2' },
  { image: '/images/hero/hero-3.png', key: 'slide3' },
];

const AUTO_PLAY_MS = 6000;

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const { t } = useLanguage();

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [next, activeIndex]);

  return (
    <section className={styles.hero} id="hero-slider" aria-label="Featured promotions">
      {SLIDES.map((slide, index) => (
        <div
          key={slide.key}
          className={`${styles.slide} ${index === activeIndex ? styles.slideActive : ''}`}
          aria-hidden={index !== activeIndex}
        >
          <div className={styles.slideImage}>
            <Image
              src={slide.image}
              alt="Prezzies premium sportswear"
              fill
              priority={index === 0}
              sizes="100vw"
              quality={85}
            />
          </div>
          <div className={styles.slideOverlay} />

          <div className={styles.slideContent}>
            <span className={styles.slideEyebrow}>{t('tagline')}</span>
            <h1 className={styles.slideTitle}>{t('hero.title')}</h1>
            <p className={styles.slideSubtitle}>{t('hero.subtitle')}</p>
            <Link href="/category/shoes" className={styles.heroCta}>
              {t('hero.cta')}
              <ArrowRight size={18} weight="bold" />
            </Link>
          </div>
        </div>
      ))}

      {/* Indicators */}
      <div className={styles.indicators} role="tablist" aria-label="Slide navigation">
        {SLIDES.map((slide, index) => (
          <button
            key={slide.key}
            className={`${styles.indicator} ${index === activeIndex ? styles.indicatorActive : ''}`}
            onClick={() => setActiveIndex(index)}
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
