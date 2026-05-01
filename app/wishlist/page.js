'use client';

import { useWishlist } from '@/context/WishlistContext';
import { useLanguage } from '@/context/LanguageContext';
import ProductCard from '@/components/ui/ProductCard';
import { Heart } from '@phosphor-icons/react';
import Link from 'next/link';
import allProducts from '@/data/products.json';
import styles from './page.module.css';

/**
 * Wishlist page.
 *
 * WishlistContext stores **product IDs** — we resolve them to full
 * product objects here so ProductCard receives the shape it expects.
 */
export default function WishlistPage() {
  const { items } = useWishlist();
  const { t, locale } = useLanguage();

  /* Resolve IDs → full product objects (filter out any stale refs) */
  const products = items
    .map((id) => allProducts.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <main className={styles.page}>
      <div className="container">
        <div className={styles.header}>
          <h1 className={styles.title}>
            <Heart size={32} weight="fill" className={styles.titleIcon} />
            {t('wishlist.title')}
          </h1>
          <p className={styles.count}>
            {products.length} {products.length === 1
              ? t('wishlist.itemSingular')
              : t('wishlist.itemPlural')}
          </p>
        </div>

        {products.length === 0 ? (
          <div className={styles.emptyState}>
            <Heart size={72} weight="thin" className={styles.emptyIcon} />
            <h2 className={styles.emptyTitle}>{t('wishlist.emptyTitle')}</h2>
            <p className={styles.emptyText}>{t('wishlist.emptyText')}</p>
            <Link href="/category/shoes" className={styles.shopBtn}>
              {t('cart.shopNow')}
            </Link>
          </div>
        ) : (
          <div className={styles.grid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
