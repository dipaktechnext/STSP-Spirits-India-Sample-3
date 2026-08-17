/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { Product, CartItem, SpiritCategory } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProductCatalogue } from './components/ProductCatalogue';
import { ProductDetailModal } from './components/ProductDetailModal';
import { DistillationStory } from './components/DistillationStory';
import { CocktailJournal } from './components/CocktailJournal';
import { AwardsSection } from './components/AwardsSection';
import { StateExciseChecker } from './components/StateExciseChecker';
import { ConnoisseursClub } from './components/ConnoisseursClub';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { AgeVerificationModal } from './components/AgeVerificationModal';
import { Footer } from './components/Footer';

export default function App() {
  // Global View Navigation: 'home' | 'shop' | 'story' | 'journal' | 'awards' | 'compliance'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<SpiritCategory>('All');

  // State Jurisdiction & Age Verification
  const [userState, setUserState] = useState<string>('Karnataka');
  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(false);
  const [showAgeModal, setShowAgeModal] = useState<boolean>(false);

  // Cart State
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      product: PRODUCTS[0], // Pre-populate with flagship single malt for immediate visual delight
      quantity: 1,
      giftWrap: false,
    }
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState<string>('STSPFIRST10');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);

  // Wishlist State
  const [wishlistIds, setWishlistIds] = useState<string[]>(['stsp-nilgiri-botanical-gin']);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);

  // Search Modal State
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Active Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState<boolean>(false);

  // Toast Notification for Actions
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Check age verification on initial mount
  useEffect(() => {
    const verifiedStatus = localStorage.getItem('stsp_age_verified');
    const savedState = localStorage.getItem('stsp_user_state');
    if (savedState) setUserState(savedState);
    if (!verifiedStatus) {
      setShowAgeModal(true);
    } else {
      setIsAgeVerified(true);
    }
  }, []);

  // Keyboard shortcut for search (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleAgeVerified = (state: string, age: number) => {
    setUserState(state);
    setIsAgeVerified(true);
    setShowAgeModal(false);
    localStorage.setItem('stsp_age_verified', 'true');
    localStorage.setItem('stsp_user_state', state);
    showToast(`Welcome! Verified for legal delivery in ${state}.`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Operations
  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    customEngraving?: string,
    giftWrap?: boolean
  ) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.customEngraving === customEngraving &&
          item.giftWrap === giftWrap
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, quantity, customEngraving, giftWrap }];
      }
    });

    showToast(`Added ${quantity}x ${product.name} to your Bar.`);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
    showToast('Bottle removed from your Bar.');
  };

  // Wishlist Operations
  const handleToggleWishlist = (product: Product) => {
    if (wishlistIds.includes(product.id)) {
      setWishlistIds((prev) => prev.filter((id) => id !== product.id));
      showToast(`Removed ${product.name} from Wishlist.`);
    } else {
      setWishlistIds((prev) => [...prev, product.id]);
      showToast(`Added ${product.name} to Wishlist.`);
    }
  };

  // Coupon Logic
  const handleApplyCoupon = (code: string) => {
    const clean = code.toUpperCase().trim();
    if (clean === 'STSPFIRST10') {
      setAppliedCoupon('STSPFIRST10');
      return { success: true, message: 'STSPFIRST10 applied: 10% Connoisseur discount.' };
    }
    if (clean === 'ROYALCLUB') {
      setAppliedCoupon('ROYALCLUB');
      return { success: true, message: 'ROYALCLUB applied: Flat ₹1,500 off.' };
    }
    if (clean === 'SOVEREIGN20') {
      setAppliedCoupon('SOVEREIGN20');
      return { success: true, message: 'SOVEREIGN20 applied: 20% Private Reserve discount.' };
    }
    return { success: false, message: 'Invalid or expired promotion code.' };
  };

  // Subtotal & Calculations
  const rawSubtotal = cartItems.reduce((sum, item) => {
    const itemBasePrice = item.product.price;
    const engravingExtra = item.customEngraving ? 450 : 0;
    const giftExtra = item.giftWrap ? 850 : 0;
    return sum + (itemBasePrice + engravingExtra + giftExtra) * item.quantity;
  }, 0);

  let discountAmount = 0;
  if (appliedCoupon === 'STSPFIRST10') {
    discountAmount = Math.round(rawSubtotal * 0.1);
  } else if (appliedCoupon === 'ROYALCLUB') {
    discountAmount = Math.min(rawSubtotal, 1500);
  } else if (appliedCoupon === 'SOVEREIGN20') {
    discountAmount = Math.round(rawSubtotal * 0.2);
  }

  const cartTotal = Math.max(0, rawSubtotal - discountAmount);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const wishlistProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleOpenProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleShopSpiritFromJournal = (category: SpiritCategory) => {
    setSelectedCategory(category);
    setActiveTab('shop');
    const el = document.getElementById('spirits-catalogue');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f2ed] flex flex-col justify-between selection:bg-[#C5A059] selection:text-[#0a0a0a]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 bg-[#141414] border border-[#C5A059]/40 text-[#f5f2ed] text-xs font-semibold rounded-2xl shadow-2xl flex items-center gap-2 animate-fadeIn backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Luxury Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        cartTotal={cartTotal}
        wishlistCount={wishlistIds.length}
        openCart={() => setIsCartOpen(true)}
        openWishlist={() => setIsWishlistOpen(true)}
        openSearch={() => setIsSearchOpen(true)}
        openAgeModal={() => setShowAgeModal(true)}
        userState={userState}
        onSelectCategory={(cat) => setSelectedCategory(cat as SpiritCategory)}
      />

      {/* Dynamic Main Body Content based on active navigation tab or full page scroll */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            {/* Cinematic Hero Section */}
            <HeroSection
              featuredProducts={PRODUCTS}
              onExploreClick={() => {
                const el = document.getElementById('spirits-catalogue');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
                else setActiveTab('shop');
              }}
              onStoryClick={() => setActiveTab('story')}
              onProductClick={handleOpenProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              userState={userState}
            />

            {/* Product Showcase Catalogue */}
            <ProductCatalogue
              products={PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onQuickView={handleOpenProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />

            {/* Distillation Story Section */}
            <DistillationStory />

            {/* Mixology & Cocktail Journal */}
            <CocktailJournal onShopSpirit={handleShopSpiritFromJournal} />

            {/* Global Awards & Accolades */}
            <AwardsSection />

            {/* State Delivery & Excise Checker */}
            <StateExciseChecker
              currentCityState={userState}
              onStateSelect={(st) => {
                setUserState(st);
                localStorage.setItem('stsp_user_state', st);
                showToast(`Switched delivery state to ${st}.`);
              }}
            />

            {/* VIP Sovereign Connoisseurs Guild */}
            <ConnoisseursClub />
          </>
        )}

        {activeTab === 'shop' && (
          <div className="pt-24 pb-12">
            <ProductCatalogue
              products={PRODUCTS}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              onQuickView={handleOpenProduct}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              wishlistIds={wishlistIds}
              onToggleWishlist={handleToggleWishlist}
            />
          </div>
        )}

        {activeTab === 'story' && (
          <div className="pt-20">
            <DistillationStory />
            <AwardsSection />
          </div>
        )}

        {activeTab === 'journal' && (
          <div className="pt-20">
            <CocktailJournal onShopSpirit={handleShopSpiritFromJournal} />
          </div>
        )}

        {activeTab === 'awards' && (
          <div className="pt-20">
            <AwardsSection />
            <DistillationStory />
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="pt-20">
            <StateExciseChecker
              currentCityState={userState}
              onStateSelect={(st) => {
                setUserState(st);
                localStorage.setItem('stsp_user_state', st);
                showToast(`Switched delivery state to ${st}.`);
              }}
            />
          </div>
        )}
      </main>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onAddToCart={handleAddToCart}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        userState={userState}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
        userState={userState}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        discountAmount={discountAmount}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        userState={userState}
        appliedCoupon={appliedCoupon}
        discountAmount={discountAmount}
        onOrderSuccess={() => {
          setCartItems([]);
          showToast('Order confirmed! State Excise Pass generated.');
        }}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistProducts={wishlistProducts}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onQuickView={handleOpenProduct}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={handleOpenProduct}
      />

      {/* Mandatory Age & State Verification Modal */}
      <AgeVerificationModal
        isOpen={showAgeModal}
        onVerified={handleAgeVerified}
        currentState={userState}
      />

      {/* Luxury Footer with Statutory Health Notices */}
      <Footer
        onNavClick={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        openAgeModal={() => setShowAgeModal(true)}
      />

    </div>
  );
}
