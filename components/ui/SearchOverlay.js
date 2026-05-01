'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MagnifyingGlass } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import { formatPrice, debounce } from '@/lib/utils';
import products from '@/data/products.json';
import styles from './SearchOverlay.module.css';

export default function SearchOverlay({ isOpen, onClose }) {
  const { t, locale } = useLanguage();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setResults([]);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const searchProducts = useCallback(
    debounce((q) => {
      if (!q.trim()) {
        setResults([]);
        return;
      }
      const lower = q.toLowerCase();
      const matches = products.filter(
        (p) =>
          p.name.toLowerCase().includes(lower) ||
          p.nameAr.includes(q) ||
          p.brand.toLowerCase().includes(lower) ||
          p.colorway.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower)
      );
      setResults(matches.slice(0, 8));
    }, 200),
    []
  );

  const handleInput = (e) => {
    const val = e.target.value;
    setQuery(val);
    searchProducts(val);
  };

  return (
    <div
      className={`${styles.overlay} ${isOpen ? styles.overlayOpen : ''}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div className={styles.container}>
        <div className={styles.searchBar}>
          <MagnifyingGlass size={20} weight="bold" />
          <input
            ref={inputRef}
            className={styles.searchInput}
            type="text"
            value={query}
            onChange={handleInput}
            placeholder={t('search.placeholder')}
            autoComplete="off"
          />
          <button className={styles.closeBtn} onClick={onClose}>
            ESC
          </button>
        </div>

        <div className={styles.results}>
          {query.trim() && results.length === 0 && (
            <div className={styles.empty}>{t('search.noResults')}</div>
          )}

          {results.map((product) => {
            const name = locale === 'ar' ? product.nameAr : product.name;
            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className={styles.resultItem}
                onClick={onClose}
              >
                <div className={styles.resultImage}>
                  <Image
                    src={product.images[0]}
                    alt={name}
                    fill
                    sizes="48px"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
                <div className={styles.resultInfo}>
                  <div className={styles.resultName}>{name}</div>
                  <div className={styles.resultMeta}>
                    {product.brand} · {product.colorway}
                  </div>
                </div>
                <span className={styles.resultPrice}>
                  {formatPrice(product.price, locale)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
