import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlistProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0a0a] border-l border-[#C5A059]/30 shadow-2xl flex flex-col justify-between text-left">
          
          {/* Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#121212]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#181818] border border-[#C5A059]/40 flex items-center justify-center">
                <Heart className="w-4 h-4 text-[#C5A059] fill-current" />
              </div>
              <div>
                <h3 className="font-serif-luxury text-base font-bold text-[#f5f2ed]">
                  Connoisseur Wishlist
                </h3>
                <div className="text-[11px] text-[#9a9a9a]">
                  {wishlistProducts.length} saved {wishlistProducts.length === 1 ? 'bottle' : 'bottles'}
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#9a9a9a] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#141414] text-[#C5A059] flex items-center justify-center mx-auto text-2xl border border-white/10">
                  🥃
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif-luxury text-base font-bold text-[#f5f2ed]">
                    Your Wishlist is Empty
                  </h4>
                  <p className="text-xs text-[#717171] max-w-xs mx-auto">
                    Save your favorite single malts and craft gins here to track allocations or purchase later.
                  </p>
                </div>
              </div>
            ) : (
              wishlistProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-4 rounded-2xl bg-[#121212] border border-white/5 flex gap-3 text-left relative"
                >
                  <div
                    onClick={() => {
                      onClose();
                      onQuickView(p);
                    }}
                    className="w-16 h-20 rounded-xl bg-[#181818] p-1 flex items-center justify-center shrink-0 border border-white/5 cursor-pointer"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold">
                      {p.category} • {p.abv}% ABV
                    </div>
                    <h4
                      onClick={() => {
                        onClose();
                        onQuickView(p);
                      }}
                      className="font-serif-luxury text-xs sm:text-sm font-bold text-[#f5f2ed] truncate cursor-pointer hover:text-[#C5A059]"
                    >
                      {p.name}
                    </h4>
                    <div className="text-xs font-bold text-[#f5f2ed]">
                      ₹{p.price.toLocaleString('en-IN')}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        onClick={() => onAddToCart(p)}
                        className="px-3 py-1.5 rounded-lg bg-[#C5A059] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider hover:bg-[#d4b57a] transition-all cursor-pointer flex items-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3 text-[#0a0a0a]" /> Move to Bar
                      </button>

                      <button
                        onClick={() => onRemoveFromWishlist(p)}
                        className="p-1.5 text-[#717171] hover:text-red-400 transition-colors"
                        title="Remove from wishlist"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-5 border-t border-white/10 bg-[#121212]">
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#1a1a1a] text-[#f5f2ed] text-xs font-bold uppercase tracking-wider hover:bg-[#252525] border border-white/5 transition-colors cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
