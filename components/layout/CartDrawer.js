'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, ShoppingBag, Minus, Plus } from '@phosphor-icons/react';
import { useCart } from '@/context/CartContext';
import { useLanguage } from '@/context/LanguageContext';
import { formatPrice } from '@/lib/utils';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCart();
  const { t, locale } = useLanguage();
  const drawerRef = useRef(null);

  /* Trap focus inside drawer when open */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeCart();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeCart]);

  const isEmpty = items.length === 0;

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        ref={drawerRef}
        className={`${styles.drawer} ${isOpen ? styles.drawerOpen : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('cart.title')}
        id="cart-drawer"
      >
        {/* Header */}
        <div className={styles.drawerHeader}>
          <h2 className={styles.drawerTitle}>{t('cart.title')}</h2>
          <button
            className={styles.closeBtn}
            onClick={closeCart}
            aria-label="Close cart"
          >
            <X size={22} weight="light" />
          </button>
        </div>

        {/* Body */}
        <div className={styles.drawerBody}>
          {isEmpty ? (
            <div className={styles.emptyState}>
              <ShoppingBag size={56} weight="thin" className={styles.emptyIcon} />
              <h3 className={styles.emptyTitle}>{t('cart.empty')}</h3>
              <p className={styles.emptyMessage}>{t('cart.emptyMessage')}</p>
              <Link
                href="/category/shoes"
                className={styles.checkoutBtn}
                onClick={closeCart}
                style={{ maxWidth: '200px' }}
              >
                {t('cart.shopNow')}
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.key} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <Image
                    src={item.image}
                    alt={locale === 'ar' ? item.nameAr : item.name}
                    width={80}
                    height={80}
                    style={{ objectFit: 'cover' }}
                  />
                </div>

                <div className={styles.itemInfo}>
                  <span className={styles.itemName}>
                    {locale === 'ar' ? item.nameAr : item.name}
                  </span>
                  <span className={styles.itemMeta}>
                    {item.colorway} · {t('filter.sizes')}: {item.size}
                  </span>
                  <span className={styles.itemPrice}>
                    {formatPrice(item.price, locale)}
                  </span>

                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.key, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} weight="bold" />
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button
                        className={styles.qtyBtn}
                        onClick={() => updateQuantity(item.key, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} weight="bold" />
                      </button>
                    </div>

                    <button
                      className={styles.removeBtn}
                      onClick={() => removeItem(item.key)}
                    >
                      {t('cart.remove')}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {!isEmpty && (
          <div className={styles.drawerFooter}>
            <div className={styles.subtotalRow}>
              <span className={styles.subtotalLabel}>{t('cart.subtotal')}</span>
              <span className={styles.subtotalValue}>{formatPrice(subtotal, locale)}</span>
            </div>

            <Link
              href="/checkout"
              className={styles.checkoutBtn}
              onClick={closeCart}
            >
              {t('cart.checkout')}
            </Link>

            <button className={styles.continueBtn} onClick={closeCart}>
              {t('cart.continueShopping')}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
