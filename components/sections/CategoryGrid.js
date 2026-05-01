'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import categories from '@/data/categories.json';
import styles from './CategoryGrid.module.css';

export default function CategoryGrid() {
  const { t, locale } = useLanguage();
  const containerRef = useScrollReveal();

  return (
    <section className={`${styles.section} section`} ref={containerRef} id="category-grid">
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <h2 className={styles.title}>{t('section.categories')}</h2>
          <Link href="/category/shoes" className={styles.viewAll}>
            {t('section.viewAll')}
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className={`${styles.grid} reveal-stagger`}>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className={`${styles.categoryCard} reveal`}
            >
              <Image
                src={cat.image}
                alt={locale === 'ar' ? cat.nameAr : cat.name}
                fill
                sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                className={styles.categoryImage}
              />
              <div className={styles.categoryOverlay} />
              <div className={styles.categoryInfo}>
                <h3 className={styles.categoryName}>
                  {locale === 'ar' ? cat.nameAr : cat.name}
                </h3>
                <span className={styles.categoryCount}>
                  {cat.count} {cat.count === 1 ? 'product' : 'products'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
