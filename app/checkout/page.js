'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/utils';
import styles from './page.module.css';

const GOVERNORATES = [
  'Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Sharqia',
  'Dakahlia', 'Beheira', 'Gharbia', 'Monufia', 'Minya',
  'Fayoum', 'Beni Suef', 'Assiut', 'Sohag', 'Qena',
  'Luxor', 'Aswan', 'Red Sea', 'Suez', 'Ismailia',
  'Port Said', 'Damietta', 'Kafr El Sheikh', 'Matrouh',
  'North Sinai', 'South Sinai', 'New Valley',
];

const SHIPPING_FEE = 75;
const FREE_SHIPPING_THRESHOLD = 3000;

export default function CheckoutPage() {
  const { t, locale } = useLanguage();
  const { items, subtotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    /* In a real app, validate + send to backend */
    setOrderPlaced(true);
    clearCart();
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <main className={styles.page}>
        <div className="container">
          <div className={styles.emptyCart}>
            <h2>{t('cart.empty')}</h2>
            <p>{t('cart.emptyMessage')}</p>
            <Link href="/" className={styles.shopLink}>
              {t('cart.shopNow')}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className={styles.page}>
        <div className="container">
          <div className={styles.emptyCart}>
            <h2>🎉 Order Placed!</h2>
            <p>
              Thank you for shopping with Prezzies. We&apos;ll contact you to
              confirm your order.
            </p>
            <Link href="/" className={styles.shopLink}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <div className="container">
        <h1 className={styles.title}>{t('checkout.title')}</h1>

        <form className={styles.grid} onSubmit={handlePlaceOrder}>
          {/* ── Left: Form ── */}
          <div>
            {/* Contact */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Contact</h2>
              <div className={styles.formGrid}>
                <div className={styles.formGridHalf}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="firstName">
                      {t('checkout.name')}
                    </label>
                    <input
                      id="firstName"
                      className={styles.input}
                      type="text"
                      required
                      placeholder="Ahmed"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      className={styles.input}
                      type="text"
                      required
                      placeholder="Mohamed"
                    />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="phone">
                    {t('checkout.phone')}
                  </label>
                  <input
                    id="phone"
                    className={styles.input}
                    type="tel"
                    required
                    placeholder="01X XXXX XXXX"
                  />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>
                {t('checkout.shipping')}
              </h2>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="address">
                    {t('checkout.address')}
                  </label>
                  <input
                    id="address"
                    className={styles.input}
                    type="text"
                    required
                    placeholder="Street, Building, Floor, Apartment"
                  />
                </div>
                <div className={styles.formGridHalf}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="city">
                      {t('checkout.city')}
                    </label>
                    <input
                      id="city"
                      className={styles.input}
                      type="text"
                      required
                      placeholder="Nasr City"
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="governorate">
                      {t('checkout.governorate')}
                    </label>
                    <select
                      id="governorate"
                      className={styles.select}
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select
                      </option>
                      {GOVERNORATES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="notes">
                    Notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    className={styles.textarea}
                    placeholder="Any delivery instructions..."
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className={styles.section}>
              <h2 className={styles.sectionTitle}>Payment Method</h2>
              <div className={styles.paymentMethods}>
                <button
                  type="button"
                  className={`${styles.paymentPill} ${paymentMethod === 'cod' ? styles.paymentPillActive : ''}`}
                  onClick={() => setPaymentMethod('cod')}
                >
                  💰 Cash on Delivery
                </button>
                <button
                  type="button"
                  className={`${styles.paymentPill} ${paymentMethod === 'vodafone' ? styles.paymentPillActive : ''}`}
                  onClick={() => setPaymentMethod('vodafone')}
                >
                  📱 Vodafone Cash
                </button>
                <button
                  type="button"
                  className={`${styles.paymentPill} ${paymentMethod === 'instapay' ? styles.paymentPillActive : ''}`}
                  onClick={() => setPaymentMethod('instapay')}
                >
                  🏦 InstaPay
                </button>
              </div>
            </div>
          </div>

          {/* ── Right: Summary ── */}
          <div className={styles.summary}>
            <h2 className={styles.summaryTitle}>{t('checkout.summary')}</h2>

            {items.map((item) => (
              <div key={item.key} className={styles.summaryItem}>
                <div className={styles.summaryImage}>
                  <Image
                    src={item.image}
                    alt={locale === 'ar' ? item.nameAr : item.name}
                    fill
                    sizes="64px"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <div className={styles.summaryItemInfo}>
                  <span className={styles.summaryItemName}>
                    {locale === 'ar' ? item.nameAr : item.name}
                  </span>
                  <span className={styles.summaryItemMeta}>
                    Size: {item.size} · Qty: {item.quantity}
                  </span>
                </div>
                <span className={styles.summaryItemPrice}>
                  {formatPrice(item.price * item.quantity, locale)}
                </span>
              </div>
            ))}

            <div className={styles.summaryRow}>
              <span>{t('cart.subtotal')}</span>
              <span>{formatPrice(subtotal, locale)}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>
                {shipping === 0 ? 'Free' : formatPrice(shipping, locale)}
              </span>
            </div>
            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>{formatPrice(total, locale)}</span>
            </div>

            <button type="submit" className={styles.placeOrderBtn}>
              {t('checkout.placeOrder')}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
