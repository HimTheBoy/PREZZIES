'use client';

import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import ProductCard from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import styles from './FeaturedProducts.module.css';

export default function BestSellers() {
  const { t } = useLanguage();
  const containerRef = useScrollReveal();

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 8);

  return (
    <section className="section" ref={containerRef} id="best-sellers">
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <h2 className={styles.title}>{t('section.bestSellers')}</h2>
          <Link href="/category/shoes" className={styles.viewAll}>
            {t('section.viewAll')}
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className={`${styles.grid} reveal-stagger`}>
          {bestSellers.map((product) => (
            <div key={product.id} className="reveal">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
