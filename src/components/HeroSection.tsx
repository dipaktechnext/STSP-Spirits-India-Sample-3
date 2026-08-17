import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, Flame, Wine, Compass } from 'lucide-react';
import { Product } from '../types';

interface HeroSectionProps {
  featuredProducts: Product[];
  onExploreClick: () => void;
  onStoryClick: () => void;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  userState: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProducts,
  onExploreClick,
  onStoryClick,
  onProductClick,
  onAddToCart,
  userState,
}) => {
  // Let user switch between top 3 showcased hero bottles
  const showcaseList = featuredProducts.slice(0, 3);
  const [activeBottleIndex, setActiveBottleIndex] = useState(0);
  const currentBottle = showcaseList[activeBottleIndex] || featuredProducts[0];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden bg-[#0a0a0a]">
      {/* Background Ambient Glow & Atmospheric Rings */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-[#C5A059]/15 via-[#937435]/10 to-transparent rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 -left-20 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[#e07a5f]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Subtle background geometric mandala / alchemy circle lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.04] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand Story & Call to Action (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161616] border border-[#C5A059]/30 shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5A059]">
                Master Distillers of India • Est. 2012
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif-luxury font-bold text-[#f5f2ed] tracking-tight leading-[1.1]">
                Raise the <br />
                <span className="gold-gradient-text">Spirit of India</span>
              </h1>
              <p className="font-cormorant text-xl sm:text-2xl text-[#d4b57a] italic font-normal tracking-wide">
                Where ancient Himalayan alchemical water meets slow copper pot distillation and tropical oak maturation.
              </p>
            </div>

            <p className="text-[#9a9a9a] text-sm sm:text-base leading-relaxed max-w-xl">
              STSP Spirits crafts India's most celebrated single malts, botanical gins, and Solera aged rums. Every bottle is a sensory homage to Indian biodiversity, heritage spice routes, and peerless craftsmanship.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onExploreClick}
                className="px-7 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-xl hover:shadow-[#C5A059]/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer flex items-center gap-2 group"
              >
                <span>Explore Spirits</span>
                <ArrowRight className="w-4 h-4 text-[#0a0a0a] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onStoryClick}
                className="px-6 py-3.5 rounded-xl bg-[#141414] border border-[#C5A059]/30 text-[#f5f2ed] hover:text-[#C5A059] font-medium text-xs uppercase tracking-[0.2em] hover:border-[#C5A059] hover:bg-[#1a1a1a] transition-all cursor-pointer flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#C5A059]" />
                <span>Our Distillation Story</span>
              </button>
            </div>

            {/* Trust and Provenance Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-[#9a9a9a]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#C5A059]/25 flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <div className="text-[#f5f2ed] font-semibold text-xs">Global Double Gold</div>
                  <div className="text-[10px] text-[#717171]">San Francisco & IWSC</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#C5A059]/25 flex items-center justify-center shrink-0">
                  <Flame className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <div className="text-[#f5f2ed] font-semibold text-xs">Copper Pot Stills</div>
                  <div className="text-[10px] text-[#717171]">Small Batch Artisanal</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5 col-span-2 sm:col-span-1">
                <div className="w-8 h-8 rounded-lg bg-[#141414] border border-[#C5A059]/25 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                </div>
                <div>
                  <div className="text-[#f5f2ed] font-semibold text-xs">100% State Compliant</div>
                  <div className="text-[10px] text-[#717171]">Delivering in {userState}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Bottle Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Bottle Card Display */}
            <div className="relative w-full max-w-md bg-gradient-to-b from-[#181818] via-[#121212] to-[#0a0a0a] border border-[#C5A059]/30 rounded-3xl p-6 shadow-2xl backdrop-blur-xl group overflow-hidden">
              {/* Corner Ambient Shine */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A059]/15 rounded-full blur-2xl pointer-events-none" />
              
              {/* Top Badge */}
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
                  {currentBottle.badge || 'Distiller’s Choice'}
                </span>
                <span className="text-xs text-[#9a9a9a] font-mono">
                  {currentBottle.batchNumber}
                </span>
              </div>

              {/* Bottle Image with Ambient Glow */}
              <div
                onClick={() => onProductClick(currentBottle)}
                className="relative h-72 sm:h-80 flex items-center justify-center cursor-pointer my-2"
              >
                <div className="absolute inset-0 bg-radial from-[#C5A059]/20 via-transparent to-transparent rounded-full blur-2xl transform group-hover:scale-110 transition-transform duration-700" />
                <img
                  src={currentBottle.image}
                  alt={currentBottle.name}
                  className="relative z-10 max-h-full object-contain filter drop-shadow-[0_20px_25px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-500 rounded-xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottle Info */}
              <div className="text-center space-y-2 mt-3">
                <div className="text-xs text-[#C5A059] tracking-widest uppercase font-medium">
                  {currentBottle.category} • {currentBottle.abv}% ABV • {currentBottle.volume}
                </div>
                <h3
                  onClick={() => onProductClick(currentBottle)}
                  className="text-xl font-serif-luxury font-bold text-[#f5f2ed] hover:text-[#C5A059] transition-colors cursor-pointer"
                >
                  {currentBottle.name}
                </h3>
                <p className="text-xs text-[#9a9a9a] line-clamp-2 px-2">
                  {currentBottle.tagline}
                </p>

                {/* Tasting notes tags */}
                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                  {currentBottle.tastingNotes.slice(0, 3).map((note, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-full bg-[#181818] border border-white/5 text-[10px] text-[#d4b57a]"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                {/* Price and Add to cart */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10 mt-3">
                  <div className="text-left">
                    <div className="text-[10px] text-[#717171] uppercase tracking-wider">Price per bottle</div>
                    <div className="text-xl font-bold text-[#f5f2ed] flex items-baseline gap-2">
                      <span>₹{currentBottle.price.toLocaleString('en-IN')}</span>
                      {currentBottle.originalPrice && (
                        <span className="text-xs text-[#717171] line-through">
                          ₹{currentBottle.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onProductClick(currentBottle)}
                      className="px-3 py-2 rounded-lg bg-[#181818] text-xs text-[#f5f2ed] hover:bg-[#222222] border border-white/10 transition-colors cursor-pointer"
                    >
                      Quick View
                    </button>
                    <button
                      onClick={() => onAddToCart(currentBottle)}
                      className="px-4 py-2 rounded-lg bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md shadow-[#C5A059]/20"
                    >
                      Add To Bar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Showcase Selector Switcher Tabs */}
            <div className="flex items-center gap-2 mt-4">
              {showcaseList.map((bottle, idx) => (
                <button
                  key={bottle.id}
                  onClick={() => setActiveBottleIndex(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                    activeBottleIndex === idx
                      ? 'bg-[#C5A059] text-[#0a0a0a] font-semibold shadow-md'
                      : 'bg-[#141414] text-[#9a9a9a] hover:text-[#f5f2ed] border border-white/5'
                  }`}
                >
                  {bottle.category}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
