'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  ShoppingBag,
  CaretDown,
  MapPin,
} from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import ProductCard from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import branches from '@/data/branches.json';
import styles from './page.module.css';

export default function ProductDetailPage() {
  const params = useParams();
  const { t, locale } = useLanguage();
  const { addItem, openCart } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const product = products.find((p) => p.slug === params.slug);
  const [activeImage, setActiveImage] = useState(0);
  const [activeColor, setActiveColor] = useState(0);
  const [manualImageOverride, setManualImageOverride] = useState(false);
  const [selectedSize, setSelectedSize] = useState(null);
  const [sizeError, setSizeError] = useState(false);
  const [openAccordions, setOpenAccordions] = useState(new Set(['details']));
  const [showStickyBar, setShowStickyBar] = useState(false);
  const actionsRef = useRef(null);

  useEffect(() => {
    if (!actionsRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 }
    );
    observer.observe(actionsRef.current);
    return () => observer.disconnect();
  }, []);

  if (!product) {
    return (
      <div className={styles.pdp}>
        <div className="container">
          <h1>{t('product.notFound')}</h1>
          <Link href="/">{t('product.goBack')}</Link>
        </div>
      </div>
    );
  }

  const name = locale === 'ar' ? product.nameAr : product.name;
  const description =
    locale === 'ar' ? product.descriptionAr : product.description;
  const discount = calculateDiscount(product.originalPrice, product.price);
  const wishlisted = isWishlisted(product.id);
  const currentColor = product.colors[activeColor]?.name || product.colorway;

  const productBranches = branches.filter((b) =>
    product.branches.includes(b.id)
  );

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes.length > 1) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1500);
      return;
    }
    addItem(product, selectedSize || product.sizes[0], currentColor, 1);
    openCart();
  };

  const handleBuyNow = () => {
    if (!selectedSize && product.sizes.length > 1) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1500);
      return;
    }
    addItem(product, selectedSize || product.sizes[0], currentColor, 1);
    window.location.href = '/checkout';
  };

  const handleColorChange = (index) => {
    setActiveColor(index);
    setActiveImage(0);
    setManualImageOverride(false);
  };

  const toggleAccordion = (key) => {
    setOpenAccordions((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <main className={styles.pdp}>
      <div className="container">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">{t('nav.home')}</Link>
          <span>/</span>
          <Link href={`/category/${product.category}`}>
            {product.category.charAt(0).toUpperCase() +
              product.category.slice(1)}
          </Link>
          <span>/</span>
          <span>{name}</span>
        </nav>

        <div className={styles.grid}>
          {/* ── Gallery ── */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <Image
                src={
                  manualImageOverride
                    ? product.images[activeImage]
                    : (product.colors[activeColor]?.image || product.images[activeImage] || product.images[0])
                }
                alt={name}
                fill
                sizes="(max-width: 767px) 100vw, 50vw"
                priority
                style={{ objectFit: 'contain' }}
              />
              <button
                className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''}`}
                onClick={() => toggleWishlist(product.id)}
                aria-label={
                  wishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                }
              >
                <Heart size={22} weight={wishlisted ? 'fill' : 'regular'} />
              </button>
            </div>

            <div className={styles.thumbnails}>
              {product.images.map((img, i) => (
                <button
                  key={i}
                  className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                  onClick={() => { setActiveImage(i); setManualImageOverride(true); }}
                  aria-label={`View image ${i + 1}`}
                >
                  <Image
                    src={img}
                    alt={`${name} view ${i + 1}`}
                    width={72}
                    height={72}
                    style={{ objectFit: 'contain' }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* ── Info ── */}
          <div className={styles.info}>
            <span className={styles.brandLabel}>{product.brand}</span>
            <h1 className={styles.productName}>{name}</h1>
            <span className={styles.colorwayLabel}>{product.colorway}</span>

            <div className={styles.priceBlock}>
              <span className={styles.currentPrice}>
                {formatPrice(product.price, locale)}
              </span>
              {product.originalPrice && (
                <>
                  <span className={styles.originalPrice}>
                    {formatPrice(product.originalPrice, locale)}
                  </span>
                  <span className={styles.discountBadge}>-{discount}%</span>
                </>
              )}
            </div>

            {/* Branch availability */}
            <div className={styles.branchesBadge}>
              <MapPin size={16} weight="fill" />
              {t('product.availableAt')}{' '}
              {productBranches
                .map((b) =>
                  (locale === 'ar' ? b.nameAr : b.name).split(' ').pop()
                )
                .join(', ')}
            </div>

            {/* Color swatches */}
            {product.colors.length > 1 && (
              <div className={styles.sizeSection}>
                <span className={styles.sizeLabel}>
                  {t('filter.color')}: {currentColor}
                </span>
                <div className={styles.sizes} style={{ marginTop: 8 }}>
                  {product.colors.map((color, i) => (
                    <button
                      key={color.name}
                      className={`${styles.sizeBtn} ${i === activeColor ? styles.sizeBtnActive : ''}`}
                      style={{
                        backgroundColor: color.hex,
                        color:
                          color.hex === '#FFFFFF' || color.hex === '#F9FAFB'
                            ? '#111'
                            : '#fff',
                        borderColor:
                          i === activeColor ? 'var(--brand-blue)' : color.hex,
                      }}
                      onClick={() => handleColorChange(i)}
                    >
                      {color.name.charAt(0)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size selector */}
            <div className={`${styles.sizeSection} ${sizeError ? styles.sizeError : ''}`}>
              <div className={styles.sizeHeader}>
                <span className={styles.sizeLabel}>
                  {t('filter.sizes')}
                  {selectedSize ? `: ${selectedSize}` : ''}
                </span>
                <button className={styles.sizeGuideLink}>
                  {t('product.sizeGuide')}
                </button>
              </div>
              <div className={styles.sizes}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className={styles.actions} ref={actionsRef}>
              <button className={styles.addToCartBtn} onClick={handleAddToCart}>
                <ShoppingBag size={18} weight="bold" />
                {t('product.addToCart')}
              </button>
              <button className={styles.buyNowBtn} onClick={handleBuyNow}>
                {t('product.buyNow')}
              </button>
            </div>

            {/* Accordion */}
            <div className={styles.accordion}>
              {/* Details */}
              <div className={styles.accordionItem}>
                <button
                  className={`${styles.accordionTrigger} ${openAccordions.has('details') ? styles.accordionTriggerOpen : ''}`}
                  onClick={() => toggleAccordion('details')}
                  aria-expanded={openAccordions.has('details')}
                >
                  {t('product.details')}
                  <CaretDown size={16} weight="bold" />
                </button>
                <div
                  className={`${styles.accordionContent} ${openAccordions.has('details') ? styles.accordionContentOpen : ''}`}
                >
                  <div className={styles.accordionBody}>
                    <p>{description}</p>
                    <ul className={styles.detailsList}>
                      {product.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                    {product.styleCode && (
                      <p>
                        <strong>{t('product.style')}:</strong> {product.styleCode}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Shipping */}
              <div className={styles.accordionItem}>
                <button
                  className={`${styles.accordionTrigger} ${openAccordions.has('shipping') ? styles.accordionTriggerOpen : ''}`}
                  onClick={() => toggleAccordion('shipping')}
                  aria-expanded={openAccordions.has('shipping')}
                >
                  {t('product.shipping')}
                  <CaretDown size={16} weight="bold" />
                </button>
                <div
                  className={`${styles.accordionContent} ${openAccordions.has('shipping') ? styles.accordionContentOpen : ''}`}
                >
                  <div className={styles.accordionBody}>
                    <p>{t('product.shippingText1')}</p>
                    <p>{t('product.shippingText2')}</p>
                    <p>{t('product.shippingText3')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className={styles.relatedSection}>
            <h2 className={styles.relatedHeader}>{t('product.related')}</h2>
            <div className={styles.relatedGrid}>
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky purchase bar */}
      <div
        className={`${styles.stickyBar} ${showStickyBar ? styles.stickyBarVisible : ''}`}
      >
        <div className={styles.stickyInfo}>
          <span className={styles.stickyName}>{name}</span>
          <span className={styles.stickyPrice}>
            {formatPrice(product.price, locale)}
          </span>
        </div>
        <button className={styles.stickyBtn} onClick={handleAddToCart}>
          {t('product.addToCart')}
        </button>
      </div>
    </main>
  );
}
