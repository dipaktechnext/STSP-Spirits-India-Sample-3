import React, { useState } from 'react';
import {
  X,
  Star,
  ShoppingBag,
  Heart,
  Award,
  Sparkles,
  ShieldCheck,
  Flame,
  Droplets,
  Wine,
  MessageSquare,
  Gift,
  Share2,
  CheckCircle2,
  Sliders
} from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number, customEngraving?: string, giftWrap?: boolean) => void;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  userState: string;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  userState,
}) => {
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [customEngraving, setCustomEngraving] = useState<string>('');
  const [enableEngraving, setEnableEngraving] = useState<boolean>(false);
  const [giftWrap, setGiftWrap] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'sensory' | 'botanicals' | 'cocktail' | 'reviews'>('sensory');
  
  // New review state
  const [userReviewRating, setUserReviewRating] = useState<number>(5);
  const [userReviewAuthor, setUserReviewAuthor] = useState<string>('');
  const [userReviewComment, setUserReviewComment] = useState<string>('');
  const [reviewsList, setReviewsList] = useState<Review[]>([
    {
      id: 'rev-1',
      author: 'Rajeev Malhotra',
      location: 'Bengaluru, Karnataka',
      rating: 5,
      date: '12 Feb 2026',
      title: 'Stunning complexity on par with premium Speysides',
      comment: 'The saffron and port cask influence creates a velvety mouthfeel that outshines Scottish drams at twice the price. An essential Indian luxury bottle.',
      verified: true
    },
    {
      id: 'rev-2',
      author: 'Ananya Deshmukh',
      location: 'South Mumbai',
      rating: 5,
      date: '28 Jan 2026',
      title: 'Exceptional aromatic presence and gift presentation',
      comment: 'Ordered for our anniversary with custom gold engraving on the wood box. Arrived within 3 hours via luxury concierge in pristine temperature-controlled casing.',
      verified: true
    }
  ]);
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);
  const [addedToast, setAddedToast] = useState<boolean>(false);

  if (!isOpen || !product) return null;

  const currentMainImage = selectedImage || product.image;
  const allImages = [product.image, ...(product.secondaryImages || [])];

  const handleAddToCart = () => {
    onAddToCart(
      product,
      quantity,
      enableEngraving && customEngraving.trim() ? customEngraving.trim() : undefined,
      giftWrap
    );
    setAddedToast(true);
    setTimeout(() => {
      setAddedToast(false);
    }, 2500);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userReviewAuthor.trim() || !userReviewComment.trim()) return;

    const newRev: Review = {
      id: `rev-${Date.now()}`,
      author: userReviewAuthor.trim(),
      location: `${userState}, India`,
      rating: userReviewRating,
      date: 'Just now',
      title: 'Connoisseur Tasting Impression',
      comment: userReviewComment.trim(),
      verified: true
    };

    setReviewsList([newRev, ...reviewsList]);
    setUserReviewAuthor('');
    setUserReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      {/* Background Ambient Glow */}
      <div className="fixed w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative w-full max-w-5xl bg-[#0a0a0a] border border-[#C5A059]/35 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#121212]/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-serif-luxury text-sm font-bold gold-gradient-text tracking-widest uppercase">
              STSP Spirits India
            </span>
            <span className="text-white/20">•</span>
            <span className="text-xs text-[#9a9a9a] uppercase tracking-wider font-mono">
              {product.batchNumber}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWishlist(product)}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isWishlisted
                  ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                  : 'bg-[#181818] text-[#9a9a9a] hover:text-[#C5A059]'
              }`}
              title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#181818] text-[#9a9a9a] hover:text-white hover:bg-[#252525] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8 flex-1">
          
          {/* Main Hero Product Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left: Bottle Image & 3D Lighting Showcase (5 cols) */}
            <div className="lg:col-span-5 flex flex-col items-center space-y-4">
              <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-[#141414] border border-[#C5A059]/25 flex items-center justify-center p-4 overflow-hidden group">
                <div className="absolute inset-0 bg-radial from-[#C5A059]/20 via-transparent to-transparent rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700" />
                <img
                  src={currentMainImage}
                  alt={product.name}
                  className="relative z-10 max-h-full object-contain filter drop-shadow-[0_20px_30px_rgba(0,0,0,0.85)] group-hover:scale-105 transition-transform duration-500 rounded-xl"
                  referrerPolicy="no-referrer"
                />
                
                {product.badge && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Secondary Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex items-center gap-3">
                  {allImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(img)}
                      className={`w-16 h-16 rounded-xl border overflow-hidden p-1 transition-all cursor-pointer ${
                        currentMainImage === img
                          ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-md'
                          : 'border-white/10 bg-[#161616] hover:border-white/30'
                      }`}
                    >
                      <img
                        src={img}
                        alt="Thumbnail"
                        className="w-full h-full object-contain rounded-lg"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Provenance Micro Badges */}
              <div className="w-full bg-[#141414] border border-white/5 rounded-xl p-3.5 space-y-2 text-xs text-[#9a9a9a]">
                <div className="flex items-center justify-between">
                  <span className="text-[#717171]">Terroir Origin:</span>
                  <span className="text-[#f5f2ed] font-medium">{product.origin}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#717171]">Cask Maturation:</span>
                  <span className="text-[#f5f2ed] font-medium text-right line-clamp-1">{product.caskType}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#717171]">Distillation Style:</span>
                  <span className="text-[#f5f2ed] font-medium">{product.distillationType}</span>
                </div>
              </div>
            </div>

            {/* Right: Product Narrative & Buy Box (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Category, ABV, Ratings */}
              <div>
                <div className="flex items-center gap-2 text-xs text-[#C5A059] tracking-widest uppercase font-semibold mb-1">
                  <span>{product.category}</span>
                  <span>•</span>
                  <span>{product.abv}% ABV</span>
                  <span>•</span>
                  <span>{product.volume}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed] leading-tight">
                  {product.name}
                </h1>
                
                <p className="text-sm font-cormorant text-[#c7bfac] italic mt-1 text-base">
                  "{product.tagline}"
                </p>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-3 mt-2 text-xs">
                  <div className="flex items-center gap-1 text-[#C5A059]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(product.rating)
                            ? 'text-[#C5A059] fill-current'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[#f5f2ed] font-bold">{product.rating}</span>
                  <span className="text-[#717171]">({reviewsList.length + product.reviewCount} Connoisseur Reviews)</span>
                </div>
              </div>

              {/* Price Display */}
              <div className="p-4 rounded-xl bg-[#141414] border border-[#C5A059]/25 flex items-center justify-between">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-[#f5f2ed] flex items-baseline gap-2">
                    <span>₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#717171] line-through font-normal">
                        ₹{product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-[#9a9a9a] mt-0.5">
                    Inclusive of State Excise & GST • Verified Dispatch in <strong className="text-[#C5A059]">{userState}</strong>
                  </div>
                </div>

                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" /> In Stock for Delivery
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-[#9a9a9a] leading-relaxed">
                {product.description}
              </p>

              {/* Master Distiller Seal Quote */}
              <div className="p-4 rounded-xl bg-[#141414] border-l-2 border-[#C5A059] text-xs text-[#dcd6c8] space-y-1">
                <div className="text-[10px] uppercase font-bold text-[#C5A059] tracking-widest">
                  Master Distiller's Journal
                </div>
                <p className="italic leading-relaxed font-cormorant text-sm">
                  {product.masterDistillerNotes}
                </p>
              </div>

              {/* Customization: Laser Engraving & Luxury Box */}
              <div className="p-4 rounded-xl bg-[#141414] border border-white/10 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[#f5f2ed]">
                    <input
                      type="checkbox"
                      checked={enableEngraving}
                      onChange={(e) => setEnableEngraving(e.target.checked)}
                      className="rounded border-gray-700 bg-gray-900 text-[#C5A059] focus:ring-[#C5A059]"
                    />
                    <span>Add Custom Gold Laser Engraving (+₹450)</span>
                  </label>
                  <span className="text-[10px] text-[#C5A059]">Personalized Bottle</span>
                </div>

                {enableEngraving && (
                  <input
                    type="text"
                    maxLength={32}
                    value={customEngraving}
                    onChange={(e) => setCustomEngraving(e.target.value)}
                    placeholder="Enter name or message (e.g. Vikram's Reserve 2026)"
                    className="w-full bg-[#181818] border border-[#C5A059]/40 rounded-lg px-3 py-2 text-xs text-[#f5f2ed] placeholder-[#717171] focus:outline-none"
                  />
                )}

                <label className="flex items-center gap-2 cursor-pointer select-none text-xs text-[#f5f2ed] pt-1">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="rounded border-gray-700 bg-gray-900 text-[#C5A059] focus:ring-[#C5A059]"
                  />
                  <span className="flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>Luxury Teakwood Collector Box & Wax Seal (+₹850)</span>
                  </span>
                </label>
              </div>

              {/* Quantity & Add to Cart Controls */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {/* Quantity Pill */}
                <div className="flex items-center bg-[#181818] border border-white/10 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9a9a9a] hover:text-white hover:bg-white/5 cursor-pointer text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm text-[#f5f2ed]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[#9a9a9a] hover:text-white hover:bg-white/5 cursor-pointer text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                {/* Main Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.15em] transition-all duration-300 hover:shadow-xl hover:shadow-[#C5A059]/30 hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-[#0a0a0a]" />
                  <span>
                    Add to Bar • ₹
                    {(
                      (product.price +
                        (enableEngraving ? 450 : 0) +
                        (giftWrap ? 850 : 0)) *
                      quantity
                    ).toLocaleString('en-IN')}
                  </span>
                </button>
              </div>

              {/* Toast Feedback */}
              {addedToast && (
                <div className="p-3 bg-emerald-950/80 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs flex items-center justify-between animate-fadeIn">
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    Added {quantity}x {product.name} to your Bar!
                  </span>
                  <span className="text-[10px] text-emerald-400 underline cursor-pointer" onClick={onClose}>
                    View Bar
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Deep Sensory & Pairing Tabs */}
          <div className="border-t border-white/10 pt-8">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 overflow-x-auto no-scrollbar">
              <button
                onClick={() => setActiveTab('sensory')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'sensory'
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40'
                    : 'text-[#9a9a9a] hover:text-white'
                }`}
              >
                Sensory Profile & Nose
              </button>
              <button
                onClick={() => setActiveTab('botanicals')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'botanicals'
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40'
                    : 'text-[#9a9a9a] hover:text-white'
                }`}
              >
                Terroir Botanicals & Ingredients
              </button>
              <button
                onClick={() => setActiveTab('cocktail')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'cocktail'
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40'
                    : 'text-[#9a9a9a] hover:text-white'
                }`}
              >
                Signature Cocktail & Serving Ritual
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'bg-[#C5A059]/20 text-[#C5A059] border border-[#C5A059]/40'
                    : 'text-[#9a9a9a] hover:text-white'
                }`}
              >
                Connoisseur Reviews ({reviewsList.length})
              </button>
            </div>

            {/* Tab 1: Sensory Profile */}
            {activeTab === 'sensory' && (
              <div className="pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#141414] p-5 rounded-2xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
                    <Droplets className="w-4 h-4" /> The Nose (Aroma)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#d1d5db]">
                    {product.tastingProfile.nose.map((n, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#141414] p-5 rounded-2xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
                    <Flame className="w-4 h-4" /> The Palate (Taste)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#d1d5db]">
                    {product.tastingProfile.palate.map((p, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#141414] p-5 rounded-2xl border border-white/5 space-y-3">
                  <div className="flex items-center gap-2 text-[#C5A059] text-xs font-bold uppercase tracking-wider">
                    <Wine className="w-4 h-4" /> The Finish (Linger)
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#d1d5db]">
                    {product.tastingProfile.finish.map((f, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059]" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tab 2: Botanicals & Ingredients */}
            {activeTab === 'botanicals' && (
              <div className="pt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {product.botanicalsOrIngredients.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-[#141414] border border-white/5 flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                      <span className="text-xs text-[#f5f2ed] font-medium">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-[#141414] rounded-xl text-xs text-[#9a9a9a] leading-relaxed border border-white/5">
                  <strong className="text-[#f5f2ed]">Serving Ritual: </strong>
                  {product.servingSuggestion}
                </div>
              </div>
            )}

            {/* Tab 3: Cocktail Pairing */}
            {activeTab === 'cocktail' && (
              <div className="pt-6 bg-[#141414] p-6 rounded-2xl border border-[#C5A059]/20 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#C5A059] tracking-widest">
                      Distillery Signature Pour
                    </span>
                    <h3 className="text-lg font-serif-luxury font-bold text-[#f5f2ed]">
                      {product.suggestedCocktail.name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-[#d1d5db] leading-relaxed">
                  {product.suggestedCocktail.description}
                </p>
              </div>
            )}

            {/* Tab 4: Connoisseur Reviews & Submission */}
            {activeTab === 'reviews' && (
              <div className="pt-6 space-y-6">
                {/* Review Form */}
                <form onSubmit={handleAddReview} className="bg-[#141414] p-5 rounded-2xl border border-white/10 space-y-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                    Leave a Tasting Review
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="Your Full Name (e.g. Vikram R.)"
                      value={userReviewAuthor}
                      onChange={(e) => setUserReviewAuthor(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                      required
                    />
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[#9a9a9a]">Rating:</span>
                      <select
                        value={userReviewRating}
                        onChange={(e) => setUserReviewRating(Number(e.target.value))}
                        className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-[#C5A059] focus:outline-none"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5/5 Exceptional)</option>
                        <option value={4}>⭐⭐⭐⭐ (4/5 Great Dram)</option>
                        <option value={3}>⭐⭐⭐ (3/5 Good)</option>
                      </select>
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    placeholder="Share your tasting notes, aroma impressions, or pairing feedback..."
                    value={userReviewComment}
                    onChange={(e) => setUserReviewComment(e.target.value)}
                    className="w-full bg-[#181818] border border-white/10 rounded-xl p-3 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    required
                  />
                  <div className="flex items-center justify-between">
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-lg bg-[#C5A059] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider hover:bg-[#d4b57a] transition-colors cursor-pointer"
                    >
                      Post Connoisseur Review
                    </button>
                    {reviewSuccess && (
                      <span className="text-xs text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Review submitted successfully!
                      </span>
                    )}
                  </div>
                </form>

                {/* Existing Reviews List */}
                <div className="space-y-3">
                  {reviewsList.map((rev) => (
                    <div key={rev.id} className="p-4 rounded-xl bg-[#141414] border border-white/5 space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-[#f5f2ed]">{rev.author}</span>
                          <span className="text-[10px] text-[#717171]">({rev.location})</span>
                          {rev.verified && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-semibold">
                              Verified Connoisseur
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-[#717171]">{rev.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[#C5A059]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-current" />
                        ))}
                      </div>
                      <p className="text-xs text-[#c5c9d6] leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
