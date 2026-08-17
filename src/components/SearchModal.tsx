import React, { useState, useEffect } from 'react';
import { Search, X, Star, ArrowRight, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle search
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const results = products.filter((p) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.origin.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.tastingNotes.some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] border border-[#C5A059]/40 rounded-2xl shadow-2xl overflow-hidden animate-fadeIn text-left">
        
        {/* Search Input Bar */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3 bg-[#121212]">
          <Search className="w-5 h-5 text-[#C5A059]" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Single Malts, Gins, Rums, Botanicals, Casks (e.g. Saffron, Peat)..."
            className="w-full bg-transparent text-sm text-white placeholder-[#717171] focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-xs text-[#9a9a9a] hover:text-white">
              Clear
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#9a9a9a] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tag Suggestions */}
        <div className="p-3 bg-[#141414] border-b border-white/5 flex items-center gap-2 overflow-x-auto text-xs text-[#9a9a9a]">
          <span className="text-[#C5A059] text-[11px] font-semibold uppercase tracking-wider shrink-0">
            Suggested:
          </span>
          {['Single Malt', 'Himalayan Gin', 'Goa Solera', 'Saffron', 'Sherry Cask', 'Peated'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] border border-white/5 text-[#d1d5db] text-[11px] whitespace-nowrap cursor-pointer transition-colors"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-2">
          {query.trim() === '' ? (
            <div className="text-center py-10 text-xs text-[#717171] space-y-2">
              <Sparkles className="w-6 h-6 text-[#C5A059] mx-auto" />
              <p>Type to search the entire STSP Spirits portfolio, tasting notes, and cask types.</p>
            </div>
          ) : results.length === 0 ? (
            <div className="text-center py-10 text-xs text-[#717171]">
              No spirits found matching "{query}". Try searching for 'Whisky', 'Gin', or 'Saffron'.
            </div>
          ) : (
            results.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="p-3 rounded-xl bg-[#141414] hover:bg-[#1c1c1c] border border-white/5 hover:border-[#C5A059]/40 flex items-center justify-between cursor-pointer transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-14 rounded-lg bg-[#181818] p-1 flex items-center justify-center shrink-0 border border-white/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-[#C5A059] font-semibold">
                      {product.category} • {product.abv}% ABV
                    </div>
                    <div className="font-serif-luxury font-bold text-xs sm:text-sm text-[#f5f2ed] group-hover:text-[#C5A059] transition-colors">
                      {product.name}
                    </div>
                    <div className="text-[11px] text-[#717171] truncate max-w-sm">
                      {product.tagline}
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-xs font-bold text-[#f5f2ed]">
                    ₹{product.price.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[10px] text-[#C5A059] flex items-center gap-1 justify-end">
                    <span>View</span> <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
