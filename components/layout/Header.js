'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MagnifyingGlass, ShoppingBag, Heart } from '@phosphor-icons/react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useLanguage } from '@/context/LanguageContext';
import { NAV_LINKS, SHOP_DROPDOWN_LINKS } from '@/lib/constants';
import LanguageToggle from '@/components/ui/LanguageToggle';
import SearchOverlay from '@/components/ui/SearchOverlay';
import styles from './Header.module.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const dropdownTimeout = useRef(null);

  const openDropdown = useCallback(() => {
    clearTimeout(dropdownTimeout.current);
    setShopDropdownOpen(true);
  }, []);

  const closeDropdown = useCallback(() => {
    dropdownTimeout.current = setTimeout(() => {
      setShopDropdownOpen(false);
    }, 150);
  }, []);

  const pathname = usePathname();
  const { toggleCart, itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { t } = useLanguage();

  /* Auto-hide header on scroll down, show on scroll up */
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    setIsScrolled(currentScrollY > 50);

    if (currentScrollY > lastScrollY && currentScrollY > 200) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /* Close mobile menu on route change */
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.classList.toggle('no-scroll', isMobileOpen);
    return () => document.body.classList.remove('no-scroll');
  }, [isMobileOpen]);

  /* Keyboard shortcut: Ctrl+K to open search */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const headerClasses = [
    styles.header,
    isScrolled ? styles.headerScrolled : '',
    isHidden && !isMobileOpen ? styles.headerHidden : '',
  ].filter(Boolean).join(' ');

  const hamburgerClasses = [
    styles.hamburger,
    isMobileOpen ? styles.hamburgerOpen : '',
  ].filter(Boolean).join(' ');

  const overlayClasses = [
    styles.mobileOverlay,
    isMobileOpen ? styles.mobileOverlayOpen : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      <header className={headerClasses} id="site-header">
        <div className={styles.headerInner}>
          {/* Logo */}
          <Link href="/" className={styles.logo} aria-label="Prezzies Home">
            {t('brand')}
          </Link>

          {/* Floating pill nav (desktop) */}
          <nav className={styles.navPill} aria-label="Main navigation">
            {NAV_LINKS.map((link) =>
              link.isDropdown ? (
                <div
                  key={link.key}
                  className={styles.shopDropdownWrap}
                  onMouseEnter={openDropdown}
                  onMouseLeave={closeDropdown}
                >
                  <button
                    className={`${styles.navLink} ${pathname.startsWith('/category') ? styles.navLinkActive : ''}`}
                    aria-expanded={shopDropdownOpen}
                    aria-haspopup="true"
                  >
                    {t(link.key)}
                  </button>
                  <div className={`${styles.shopDropdown} ${shopDropdownOpen ? styles.shopDropdownOpen : ''}`}>
                    <div className={styles.shopDropdownPanel}>
                      {SHOP_DROPDOWN_LINKS.map((sub) => (
                        <Link
                          key={sub.key}
                          href={sub.href}
                          className={`${styles.shopDropdownLink} ${pathname === sub.href ? styles.shopDropdownLinkActive : ''}`}
                          onClick={() => setShopDropdownOpen(false)}
                        >
                          {t(sub.key)}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.key}
                  href={link.href}
                  className={`${styles.navLink} ${pathname === link.href ? styles.navLinkActive : ''}`}
                >
                  {t(link.key)}
                </Link>
              )
            )}
          </nav>

          {/* Right actions */}
          <div className={styles.actions}>
            <LanguageToggle />

            <button
              className={styles.actionBtn}
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
            >
              <MagnifyingGlass size={22} weight="light" />
            </button>

            <Link href="/wishlist" className={styles.actionBtn} aria-label={`Wishlist (${wishlistCount} items)`}>
              <Heart size={22} weight={wishlistCount > 0 ? 'fill' : 'light'} />
              {wishlistCount > 0 && (
                <span className={styles.cartBadge}>{wishlistCount}</span>
              )}
            </Link>

            <button
              className={styles.actionBtn}
              onClick={toggleCart}
              aria-label={`Cart (${itemCount} items)`}
              id="cart-toggle"
            >
              <ShoppingBag size={22} weight="light" />
              {itemCount > 0 && (
                <span className={styles.cartBadge}>{itemCount}</span>
              )}
            </button>

            {/* Hamburger (mobile/tablet) */}
            <button
              className={hamburgerClasses}
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              aria-label={isMobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileOpen}
              id="mobile-menu-toggle"
            >
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
              <span className={styles.hamburgerLine} />
            </button>
          </div>
        </div>

        {/* Mobile overlay */}
        <nav className={overlayClasses} aria-label="Mobile navigation">
          {NAV_LINKS.map((link) =>
            link.isDropdown ? (
              <div key={link.key} className={styles.mobileShopGroup}>
                <span className={styles.mobileNavLink} style={{ opacity: 0.5, fontSize: '1.5rem' }}>
                  {t(link.key)}
                </span>
                {SHOP_DROPDOWN_LINKS.map((sub) => (
                  <Link
                    key={sub.key}
                    href={sub.href}
                    className={styles.mobileNavLink}
                    style={{ fontSize: '1.75rem' }}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {t(sub.key)}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.key}
                href={link.href}
                className={styles.mobileNavLink}
                onClick={() => setIsMobileOpen(false)}
              >
                {t(link.key)}
              </Link>
            )
          )}
        </nav>
      </header>

      {/* Search overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
