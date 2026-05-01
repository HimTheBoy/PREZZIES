'use client';

import Link from 'next/link';
import { ArrowRight } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import ProductCard from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import styles from './FeaturedProducts.module.css';

export default function FeaturedProducts() {
  const { t } = useLanguage();
  const containerRef = useScrollReveal();

  const featured = products.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <section className={`${styles.section} section`} ref={containerRef} id="featured-products">
      <div className="container">
        <div className={`${styles.header} reveal`}>
          <h2 className={styles.title}>{t('section.featured')}</h2>
          <Link href="/category/shoes" className={styles.viewAll}>
            {t('section.viewAll')}
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>

        <div className={`${styles.grid} reveal-stagger`}>
          {featured.map((product) => (
            <div key={product.id} className="reveal">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
