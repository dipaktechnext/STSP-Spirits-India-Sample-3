import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, Search, RotateCcw, Sparkles, Check } from 'lucide-react';
import { Product, SpiritCategory } from '../types';
import { ProductCard } from './ProductCard';

interface ProductCatalogueProps {
  products: Product[];
  selectedCategory: SpiritCategory;
  onSelectCategory: (category: SpiritCategory) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  wishlistIds: string[];
  onToggleWishlist: (product: Product) => void;
}

export const ProductCatalogue: React.FC<ProductCatalogueProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  onQuickView,
  onAddToCart,
  wishlistIds,
  onToggleWishlist,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'abv'>('featured');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categories: SpiritCategory[] = [
    'All',
    'Whisky',
    'Gin',
    'Rum',
    'Vodka',
    'Brandy',
    'Limited Edition',
  ];

  const flavorTags = [
    'all',
    'Saffron',
    'Peat Smoke',
    'Citrus',
    'Jaggery',
    'Honey',
    'Pepper',
    'Oak',
    'Cardamom',
    'Dried Figs'
  ];

  const originRegions = [
    'all',
    'Himachal Pradesh',
    'Nilgiri Hills',
    'Goa',
    'Rajasthan',
    'Sikkim',
    'Maharashtra'
  ];

  // Filtering & Sorting logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category match
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      // Search match
      if (
        searchTerm &&
        !p.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !p.tagline.toLowerCase().includes(searchTerm.toLowerCase()) &&
        !p.tastingNotes.some((n) => n.toLowerCase().includes(searchTerm.toLowerCase()))
      ) {
        return false;
      }
      // Flavor match
      if (
        selectedFlavor !== 'all' &&
        !p.tastingNotes.some((n) => n.toLowerCase().includes(selectedFlavor.toLowerCase()))
      ) {
        return false;
      }
      // Price range match
      if (selectedPriceRange === 'under-3500' && p.price >= 3500) return false;
      if (selectedPriceRange === '3500-7000' && (p.price < 3500 || p.price > 7000)) return false;
      if (selectedPriceRange === 'above-7000' && p.price <= 7000) return false;

      // Origin match
      if (selectedOrigin !== 'all' && !p.origin.toLowerCase().includes(selectedOrigin.toLowerCase())) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'abv') return b.abv - a.abv;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, searchTerm, selectedFlavor, selectedPriceRange, selectedOrigin, sortBy]);

  const resetFilters = () => {
    onSelectCategory('All');
    setSearchTerm('');
    setSelectedFlavor('all');
    setSelectedPriceRange('all');
    setSelectedOrigin('all');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchTerm !== '' ||
    selectedFlavor !== 'all' ||
    selectedPriceRange !== 'all' ||
    selectedOrigin !== 'all' ||
    sortBy !== 'featured';

  return (
    <section id="spirits-catalogue" className="py-16 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#161616] border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Curated Artisanal Collection
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#f5f2ed]">
            The Indian Craft Spirits Portfolio
          </h2>
          <p className="text-sm text-[#9a9a9a] leading-relaxed">
            Explore single malts, botanical gins, solera rums, and limited batch decanters distilled from local agricultural provenance and aged in dynamic sub-continental microclimates.
          </p>
        </div>

        {/* Category Navigation Pills */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-3 gap-2 no-scrollbar mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#C5A059] text-[#0a0a0a] shadow-lg shadow-[#C5A059]/25 font-bold'
                  : 'bg-[#141414] text-[#9a9a9a] hover:text-[#f5f2ed] hover:bg-[#1a1a1a] border border-white/5'
              }`}
            >
              {cat === 'All' ? 'All Spirits' : cat}
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="bg-[#121212] border border-[#C5A059]/20 rounded-2xl p-4 mb-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9a9a9a]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search spirits, tasting notes (e.g. Saffron, Peat, Solera)..."
                className="w-full bg-[#181818] border border-white/10 focus:border-[#C5A059] rounded-xl pl-10 pr-4 py-2.5 text-xs text-[#f5f2ed] placeholder-[#717171] focus:outline-none transition-colors"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9a9a9a] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Filters: Price & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#717171] hidden sm:inline">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#f5f2ed] focus:outline-none focus:border-[#C5A059] transition-colors cursor-pointer"
                >
                  <option value="featured">Featured Curations</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Top Rated (4.8+)</option>
                  <option value="abv">Highest ABV %</option>
                </select>
              </div>

              {/* Price Range Filter */}
              <select
                value={selectedPriceRange}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#f5f2ed] focus:outline-none focus:border-[#C5A059] transition-colors cursor-pointer"
              >
                <option value="all">All Price Ranges</option>
                <option value="under-3500">Under ₹3,500</option>
                <option value="3500-7000">₹3,500 – ₹7,000</option>
                <option value="above-7000">₹7,000+ (Luxury Reserve)</option>
              </select>

              {/* Toggle Extra Filters button */}
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 cursor-pointer ${
                  showMobileFilters || selectedFlavor !== 'all' || selectedOrigin !== 'all'
                    ? 'bg-[#C5A059]/15 border-[#C5A059] text-[#C5A059]'
                    : 'bg-[#181818] border-white/10 text-[#9a9a9a] hover:text-[#f5f2ed]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Sensory Tags</span>
              </button>

              {/* Reset Filters */}
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  className="p-2 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 border border-red-500/30 text-xs transition-colors cursor-pointer"
                  title="Reset all filters"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Expanded Sensory / Terroir Filters Panel */}
          {showMobileFilters && (
            <div className="mt-4 pt-4 border-t border-white/10 space-y-3 animate-fadeIn">
              {/* Flavor Profile chips */}
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#C5A059] font-semibold mb-2">
                  Tasting & Aroma Profile Notes
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {flavorTags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => setSelectedFlavor(tag)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                        selectedFlavor === tag
                          ? 'bg-[#C5A059] text-[#0a0a0a] font-semibold'
                          : 'bg-[#181818] text-[#9a9a9a] hover:text-[#f5f2ed] hover:bg-[#222222]'
                      }`}
                    >
                      {tag === 'all' ? 'All Flavor Notes' : tag}
                    </button>
                  ))}
                </div>
              </div>

              {/* Regional Provenance */}
              <div>
                <div className="text-[11px] uppercase tracking-wider text-[#C5A059] font-semibold mb-2">
                  Terroir & Regional Provenance
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {originRegions.map((region) => (
                    <button
                      key={region}
                      onClick={() => setSelectedOrigin(region)}
                      className={`px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                        selectedOrigin === region
                          ? 'bg-[#C5A059] text-[#0a0a0a] font-semibold'
                          : 'bg-[#181818] text-[#9a9a9a] hover:text-[#f5f2ed] hover:bg-[#222222]'
                      }`}
                    >
                      {region === 'all' ? 'All Indian Terroirs' : region}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Counter Bar */}
        <div className="flex items-center justify-between text-xs text-[#9a9a9a] mb-6 px-1">
          <div>
            Showing <strong className="text-[#f5f2ed]">{filteredProducts.length}</strong> artisanal spirits
            {selectedCategory !== 'All' && <span> in <strong className="text-[#C5A059]">{selectedCategory}</strong></span>}
          </div>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer"
            >
              Clear all active filters
            </button>
          )}
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        ) : (
          <div className="bg-[#141414] border border-white/10 rounded-2xl p-12 text-center max-w-md mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#1e1e1e] text-[#C5A059] flex items-center justify-center mx-auto text-2xl">
              🥃
            </div>
            <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">No spirits match your criteria</h3>
            <p className="text-xs text-[#9a9a9a]">
              Try adjusting your flavor tags, price range, or category filters to discover other award-winning bottles.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-lg bg-[#C5A059] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider hover:bg-[#d4b57a] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
