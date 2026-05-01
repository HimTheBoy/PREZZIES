'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import styles from './ProductCard.module.css';

/**
 * Product card with:
 * - Color swatch hover to swap image
 * - Quick-add button
 * - Wishlist toggle
 * - Sale/New badge
 * - Discount percentage
 */
export default function ProductCard({ product }) {
  const [activeColor, setActiveColor] = useState(0);
  const { t, locale } = useLanguage();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { addItem } = useCart();

  const name = locale === 'ar' ? product.nameAr : product.name;
  const currentImage = product.colors?.[activeColor]?.image || product.images?.[0] || '/images/placeholder.jpg';
  const discountPercent = calculateDiscount(product.originalPrice, product.price);
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes?.[0];
    const defaultColor = product.colors?.[activeColor]?.name || product.colorway;
    addItem(product, defaultSize, defaultColor, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleSwatchClick = (e, index) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveColor(index);
  };

  return (
    <Link
      href={`/product/${product.slug}`}
      className={styles.card}
      data-cursor="product"
    >
      {/* Image */}
      <div className={styles.imageWrap}>
        <Image
          src={currentImage}
          alt={name}
          fill
          sizes="(max-width: 767px) 50vw, (max-width: 1023px) 33vw, 25vw"
          className={styles.productImage}
        />

        {/* Badge */}
        {product.badge && (
          <span
            className={`${styles.badge} ${
              product.badge === 'SALE' ? styles.badgeSale : styles.badgeNew
            }`}
          >
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        <button
          className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlistBtnActive : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} weight={wishlisted ? 'fill' : 'light'} />
        </button>

        {/* Color swatches */}
        {product.colors?.length > 1 && (
          <div className={styles.swatches}>
            {product.colors.map((color, i) => (
              <button
                key={color.name}
                className={`${styles.swatch} ${i === activeColor ? styles.swatchActive : ''}`}
                style={{ backgroundColor: color.hex }}
                onClick={(e) => handleSwatchClick(e, i)}
                aria-label={color.name}
                title={color.name}
              />
            ))}
          </div>
        )}

        {/* Quick add */}
        <button className={styles.quickAdd} onClick={handleQuickAdd}>
          <ShoppingBag size={16} weight="bold" />
          {t('product.addToCart')}
        </button>
      </div>

      {/* Body */}
      <div className={styles.body}>
        <span className={styles.brand}>{product.brand}</span>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.colorway}>{product.colorway}</span>

        <div className={styles.priceRow}>
          <span className={styles.price}>{formatPrice(product.price, locale)}</span>
          {product.originalPrice && (
            <>
              <span className={styles.originalPrice}>
                {formatPrice(product.originalPrice, locale)}
              </span>
              <span className={styles.discount}>-{discountPercent}%</span>
            </>
          )}
        </div>
      </div>
    </Link>
  );
}
