'use client';

import { LanguageProvider } from '@/context/LanguageContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from '@/context/WishlistContext';

/**
 * Client-side provider wrapper for all app contexts.
 * Isolated as a client component so layout.js can stay server-side.
 */
export default function Providers({ children }) {
  return (
    <LanguageProvider>
      <CartProvider>
        <WishlistProvider>
          {children}
        </WishlistProvider>
      </CartProvider>
    </LanguageProvider>
  );
}
