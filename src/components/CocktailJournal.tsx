import React, { useState } from 'react';
import { COCKTAILS } from '../data/journal';
import { Wine, Sparkles, Clock, GlassWater, UtensilsCrossed, ArrowRight, Check } from 'lucide-react';
import { CocktailRecipe, SpiritCategory } from '../types';

interface CocktailJournalProps {
  onShopSpirit: (spiritCategory: SpiritCategory) => void;
}

const FOOD_PAIRINGS = [
  {
    dish: 'Smoked Kashmiri Lamb Rogan Josh',
    spirit: 'STSP Amrutayus 12-Year Single Malt',
    notes: 'The rich saffron and mountain peat smoke cut through the slow-braised lamb marrow fat with exquisite harmony.',
    image: 'https://images.unsplash.com/photo-1545247181-516773cae7be?q=80&w=800&auto=format&fit=crop'
  },
  {
    dish: 'Wild Pepper Butter-Garlic Goan Crabs',
    spirit: 'STSP Nilgiri Botanical Craft Gin',
    notes: 'Gondhoraj lime notes and Tellicherry pepper aromatics in the gin elevate the sweet succulent crab meat.',
    image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=800&auto=format&fit=crop'
  },
  {
    dish: 'Saffron & Spiced Dark Chocolate Truffles (70%)',
    spirit: 'STSP Shahi Zaffran Spiced Heritage Rum',
    notes: 'Intense roasted cacao tannins melt into the honeyed Mughal saffron and sweet cardamom warmth.',
    image: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=800&auto=format&fit=crop'
  }
];

export const CocktailJournal: React.FC<CocktailJournalProps> = ({ onShopSpirit }) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeCocktail, setActiveCocktail] = useState<CocktailRecipe>(COCKTAILS[0]);

  const filteredCocktails = COCKTAILS.filter(
    (c) => selectedFilter === 'All' || c.spiritCategory === selectedFilter
  );

  return (
    <section id="cocktail-journal" className="py-20 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
            <Wine className="w-3.5 h-3.5" />
            The Alchemist’s Journal
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#f5f2ed]">
            Mixology & Culinary Pairings
          </h2>
          <p className="text-sm text-[#9a9a9a] leading-relaxed">
            Elevate your home entertaining with signature serves engineered by India's top mixologists, designed to highlight the complex aromatics of our artisanal spirits.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-2">
          {['All', 'Whisky', 'Gin', 'Rum', 'Vodka'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                selectedFilter === cat
                  ? 'bg-[#C5A059] text-[#0a0a0a] shadow-lg shadow-[#C5A059]/20'
                  : 'bg-[#141414] text-[#9a9a9a] hover:text-white border border-white/5'
              }`}
            >
              {cat} Cocktails
            </button>
          ))}
        </div>

        {/* Spotlight Cocktail Showcase */}
        <div className="bg-[#0e0e0e] border border-[#C5A059]/30 rounded-3xl p-6 sm:p-10 shadow-2xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Recipe Visual (5 cols) */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden h-80 sm:h-96 border border-white/10 group">
              <img
                src={activeCocktail.image}
                alt={activeCocktail.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
              
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0a0a0a]/80 border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold uppercase">
                {activeCocktail.difficulty}
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-xs text-[#f5f2ed] bg-[#0a0a0a]/80 backdrop-blur-md p-3 rounded-xl border border-white/10 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" /> {activeCocktail.prepTime}
                </span>
                <span className="flex items-center gap-1.5">
                  <GlassWater className="w-3.5 h-3.5 text-[#C5A059]" /> {activeCocktail.glassware}
                </span>
              </div>
            </div>

            {/* Right: Recipe Breakdown & Ingredients (7 cols) */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div>
                <div className="text-xs text-[#C5A059] font-semibold uppercase tracking-widest">
                  Featured Spirit: {activeCocktail.spiritUsed}
                </div>
                <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed] mt-1">
                  {activeCocktail.name}
                </h3>
                <div className="text-xs text-[#9a9a9a] italic mt-1">
                  Profile: {activeCocktail.flavourProfile}
                </div>
              </div>

              {/* Ingredients Checklist */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#C5A059] mb-2">
                  Ingredients Needed:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeCocktail.ingredients.map((ing, idx) => (
                    <div key={idx} className="p-2.5 rounded-lg bg-[#141414] border border-white/5 flex items-center gap-2 text-xs">
                      <span className="w-2 h-2 rounded-full bg-[#C5A059]" />
                      <strong className="text-[#f5f2ed]">{ing.amount}</strong>
                      <span className="text-[#9a9a9a] line-clamp-1">{ing.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step-by-Step Instructions */}
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#C5A059] mb-2">
                  Mixologist Method:
                </div>
                <ol className="space-y-2 text-xs text-[#c5c9d6]">
                  {activeCocktail.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="w-5 h-5 rounded-full bg-[#181818] text-[#C5A059] font-mono text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Shop the Spirit CTA */}
              <div className="pt-2">
                <button
                  onClick={() => onShopSpirit(activeCocktail.spiritCategory)}
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-[#C5A059]/20"
                >
                  <span>Shop {activeCocktail.spiritCategory} for this Cocktail</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

          {/* Quick Selector Thumbnails for other cocktails */}
          <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {filteredCocktails.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCocktail(c)}
                className={`p-3 rounded-xl text-left border transition-all cursor-pointer ${
                  activeCocktail.id === c.id
                    ? 'bg-[#181818] border-[#C5A059] text-[#C5A059]'
                    : 'bg-[#141414] border-white/5 text-[#9a9a9a] hover:text-[#f5f2ed]'
                }`}
              >
                <div className="text-[10px] uppercase font-mono">{c.spiritCategory}</div>
                <div className="font-semibold text-xs text-[#f5f2ed] truncate mt-0.5">{c.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Indian Culinary & Food Pairings */}
        <div className="space-y-6">
          <div className="text-center space-y-1">
            <div className="text-xs text-[#C5A059] font-bold uppercase tracking-widest flex items-center justify-center gap-1.5">
              <UtensilsCrossed className="w-4 h-4" /> Royal Gastronomy
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed]">
              Sub-Continental Food Pairings
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOOD_PAIRINGS.map((pairing, idx) => (
              <div key={idx} className="rounded-2xl bg-[#0e0e0e] border border-[#C5A059]/20 overflow-hidden group shadow-xl">
                <div className="h-44 overflow-hidden relative">
                  <img
                    src={pairing.image}
                    alt={pairing.dish}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent" />
                </div>
                <div className="p-5 space-y-2 text-left">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#C5A059]/15 text-[#C5A059] font-semibold">
                    {pairing.spirit}
                  </span>
                  <h4 className="text-base font-serif-luxury font-bold text-[#f5f2ed]">
                    {pairing.dish}
                  </h4>
                  <p className="text-xs text-[#9a9a9a] leading-relaxed">
                    {pairing.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
