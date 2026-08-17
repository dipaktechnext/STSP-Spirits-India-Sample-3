import React from 'react';
import { Heart, Eye, ShoppingBag, Star, Award, Check } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
}) => {
  return (
    <div className="group relative bg-gradient-to-b from-[#141414] via-[#111111] to-[#0a0a0a] border border-[#C5A059]/20 hover:border-[#C5A059]/60 rounded-2xl p-4 sm:p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-[#C5A059]/15 flex flex-col justify-between overflow-hidden">
      
      {/* Top Bar: Badge & Wishlist */}
      <div className="flex items-center justify-between z-10">
        {product.badge ? (
          <span className="px-2.5 py-0.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#C5A059] text-[10px] font-semibold tracking-wider uppercase">
            {product.badge}
          </span>
        ) : (
          <span className="px-2.5 py-0.5 rounded-full bg-white/5 text-[#9a9a9a] text-[10px] uppercase font-medium">
            {product.category}
          </span>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`p-2 rounded-full transition-colors cursor-pointer ${
            isWishlisted
              ? 'bg-red-500/20 text-red-400 border border-red-500/30'
              : 'bg-[#181818] text-[#9a9a9a] hover:text-[#C5A059] hover:bg-[#222222]'
          }`}
          title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Bottle Image with Ambient Glow and Quick Hover Actions */}
      <div
        onClick={() => onQuickView(product)}
        className="relative my-3 h-52 sm:h-56 flex items-center justify-center cursor-pointer overflow-hidden rounded-xl bg-gradient-to-b from-black/30 to-transparent"
      >
        <div className="absolute inset-0 bg-radial from-[#C5A059]/15 via-transparent to-transparent rounded-full blur-xl group-hover:scale-125 transition-transform duration-500" />
        
        <img
          src={product.image}
          alt={product.name}
          className="relative z-10 max-h-full object-contain filter drop-shadow-[0_15px_20px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          referrerPolicy="no-referrer"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView(product);
            }}
            className="px-3 py-1.5 rounded-lg bg-[#0a0a0a]/90 border border-[#C5A059]/50 text-xs text-[#f5f2ed] hover:text-[#C5A059] flex items-center gap-1.5 shadow-lg cursor-pointer transform translate-y-2 group-hover:translate-y-0 transition-transform"
          >
            <Eye className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Sensory View</span>
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="space-y-2 text-left pt-1">
        <div className="flex items-center justify-between text-[11px] text-[#9a9a9a]">
          <span className="font-mono text-[#C5A059]">{product.abv}% ABV • {product.volume}</span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-[#C5A059] fill-current" />
            <span className="text-[#f5f2ed] font-semibold">{product.rating}</span>
            <span className="text-[#717171]">({product.reviewCount})</span>
          </div>
        </div>

        <h3
          onClick={() => onQuickView(product)}
          className="font-serif-luxury text-base font-bold text-[#f5f2ed] group-hover:text-[#C5A059] transition-colors cursor-pointer line-clamp-1"
        >
          {product.name}
        </h3>

        <p className="text-xs text-[#9a9a9a] line-clamp-2 leading-relaxed">
          {product.tagline}
        </p>

        {/* Tasting Notes Chips */}
        <div className="flex flex-wrap gap-1 pt-1">
          {product.tastingNotes.slice(0, 3).map((note, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 rounded bg-[#181818] border border-white/5 text-[10px] text-[#d4b57a]"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Price and Cart Button */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between mt-2">
          <div>
            <div className="text-base font-bold text-[#f5f2ed] flex items-baseline gap-1.5">
              <span>₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="text-xs text-[#717171] line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            <div className="text-[9px] text-[#717171] uppercase tracking-wider">Incl. State Taxes</div>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            className="px-3.5 py-2 rounded-lg bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1.5 shadow-md shadow-[#C5A059]/15 hover:shadow-[#C5A059]/30 active:scale-95"
            title="Add to shopping cart"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#0a0a0a]" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
