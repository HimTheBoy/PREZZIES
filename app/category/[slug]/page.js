'use client';

import { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Funnel, Check } from '@phosphor-icons/react';
import { useLanguage } from '@/context/LanguageContext';
import ProductCard from '@/components/ui/ProductCard';
import products from '@/data/products.json';
import categories from '@/data/categories.json';
import styles from './page.module.css';

export default function CategoryPage() {
  const params = useParams();
  const { t, locale } = useLanguage();

  const category = categories.find((c) => c.slug === params.slug);
  const [sortBy, setSortBy] = useState('newest');
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [showFilters, setShowFilters] = useState(false);

  const categoryProducts = products.filter(
    (p) => p.category === params.slug
  );

  /* Gather unique sizes and colors from products */
  const allSizes = useMemo(() => {
    const s = new Set();
    categoryProducts.forEach((p) => p.sizes.forEach((sz) => s.add(sz)));
    return Array.from(s).sort((a, b) => {
      if (typeof a === 'number' && typeof b === 'number') return a - b;
      return String(a).localeCompare(String(b));
    });
  }, [categoryProducts]);

  const allColors = useMemo(() => {
    const map = new Map();
    categoryProducts.forEach((p) =>
      p.colors.forEach((c) => map.set(c.name, c.hex))
    );
    return Array.from(map.entries());
  }, [categoryProducts]);

  const priceMax = useMemo(
    () => Math.max(...categoryProducts.map((p) => p.price), 10000),
    [categoryProducts]
  );

  /* Filter logic */
  const filteredProducts = useMemo(() => {
    let list = [...categoryProducts];

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((s) => selectedSizes.includes(String(s)))
      );
    }

    if (selectedColors.length > 0) {
      list = list.filter((p) =>
        p.colors.some((c) => selectedColors.includes(c.name))
      );
    }

    list = list.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    /* Sort */
    switch (sortBy) {
      case 'price-low':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        list.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }

    return list;
  }, [categoryProducts, selectedSizes, selectedColors, minPrice, maxPrice, sortBy]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedSizes([]);
    setSelectedColors([]);
    setMinPrice(0);
    setMaxPrice(priceMax);
  };

  const categoryName = category
    ? locale === 'ar'
      ? category.nameAr
      : category.name
    : params.slug;

  return (
    <main className={styles.page}>
      <div className="container">
        {/* Hero */}
        <div className={styles.hero}>
          {category?.image && (
            <Image
              src={category.image}
              alt={categoryName}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              className={styles.heroBg}
            />
          )}
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle}>{categoryName}</h1>
            <p className={styles.heroCount}>
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1
                ? (locale === 'ar' ? 'منتج' : 'product')
                : (locale === 'ar' ? 'منتجات' : 'products')}
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className={styles.toolbar}>
          <button
            className={styles.filterToggle}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Funnel size={16} weight="bold" />
            {t('filter.filters')}
          </button>
          <span className={styles.resultCount}>
            {filteredProducts.length} {filteredProducts.length === 1 ? 'result' : 'results'}
          </span>
          <select
            className={styles.sortSelect}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label={t('filter.sort')}
          >
            <option value="newest">{t('filter.sortNewest')}</option>
            <option value="price-low">{t('filter.sortPriceLow')}</option>
            <option value="price-high">{t('filter.sortPriceHigh')}</option>
          </select>
        </div>

        <div className={styles.layout}>
          {/* Filter sidebar */}
          <aside
            className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ''}`}
          >
            {/* Sizes */}
            {allSizes.length > 0 && (
              <div className={styles.filterGroup}>
                <h3 className={styles.filterGroupTitle}>
                  {t('filter.sizes')}
                </h3>
                {allSizes.map((size) => (
                  <button
                    key={size}
                    className={styles.filterOption}
                    onClick={() => toggleSize(String(size))}
                  >
                    <span
                      className={`${styles.filterCheckbox} ${selectedSizes.includes(String(size)) ? styles.filterCheckboxActive : ''}`}
                    >
                      {selectedSizes.includes(String(size)) && (
                        <Check size={12} weight="bold" />
                      )}
                    </span>
                    {size}
                  </button>
                ))}
              </div>
            )}

            {/* Colors */}
            {allColors.length > 1 && (
              <div className={styles.filterGroup}>
                <h3 className={styles.filterGroupTitle}>
                  {t('filter.color')}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginTop: 4,
                  }}
                >
                  {allColors.map(([name, hex]) => (
                    <button
                      key={name}
                      className={`${styles.colorSwatch} ${selectedColors.includes(name) ? styles.colorSwatchActive : ''}`}
                      style={{ backgroundColor: hex }}
                      onClick={() => toggleColor(name)}
                      title={name}
                      aria-label={name}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Price range */}
            <div className={styles.filterGroup}>
              <h3 className={styles.filterGroupTitle}>
                {t('filter.price')}
              </h3>
              <div className={styles.priceRange}>
                {/* Dual track container */}
                <div className={styles.dualSliderTrack}>
                  <div
                    className={styles.dualSliderFill}
                    style={{
                      left: `${(minPrice / priceMax) * 100}%`,
                      right: `${100 - (maxPrice / priceMax) * 100}%`,
                    }}
                  />
                  <input
                    type="range"
                    className={styles.rangeSlider}
                    min={0}
                    max={priceMax}
                    step={100}
                    value={minPrice}
                    onChange={(e) => {
                      const val = Math.min(Number(e.target.value), maxPrice - 100);
                      setMinPrice(val);
                    }}
                    aria-label="Minimum price"
                  />
                  <input
                    type="range"
                    className={styles.rangeSlider}
                    min={0}
                    max={priceMax}
                    step={100}
                    value={maxPrice}
                    onChange={(e) => {
                      const val = Math.max(Number(e.target.value), minPrice + 100);
                      setMaxPrice(val);
                    }}
                    aria-label="Maximum price"
                  />
                </div>

                {/* Input fields */}
                <div className={styles.priceInputs}>
                  <div className={styles.priceInputGroup}>
                    <label className={styles.priceInputLabel}>{t('filter.minPrice')}</label>
                    <input
                      type="number"
                      className={styles.priceInput}
                      value={minPrice}
                      min={0}
                      max={maxPrice - 100}
                      step={100}
                      onChange={(e) => {
                        const val = Math.min(Math.max(0, Number(e.target.value)), maxPrice - 100);
                        setMinPrice(val);
                      }}
                    />
                  </div>
                  <span className={styles.priceSep}>—</span>
                  <div className={styles.priceInputGroup}>
                    <label className={styles.priceInputLabel}>{t('filter.maxPrice')}</label>
                    <input
                      type="number"
                      className={styles.priceInput}
                      value={maxPrice}
                      min={minPrice + 100}
                      max={priceMax}
                      step={100}
                      onChange={(e) => {
                        const val = Math.max(Math.min(priceMax, Number(e.target.value)), minPrice + 100);
                        setMaxPrice(val);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {(selectedSizes.length > 0 ||
              selectedColors.length > 0 ||
              maxPrice < priceMax ||
              minPrice > 0) && (
              <button className={styles.clearFilters} onClick={clearFilters}>
                {t('filter.clearAll')}
              </button>
            )}
          </aside>

          {/* Product Grid */}
          <div className={styles.productGrid}>
            {filteredProducts.length === 0 ? (
              <div className={styles.emptyState}>
                <h3>{t('search.noResults')}</h3>
                <p>{locale === 'ar' ? 'جرب تعديل الفلاتر' : 'Try adjusting your filters'}</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
