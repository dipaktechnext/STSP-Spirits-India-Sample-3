import React, { useState } from 'react';
import { DISTILLATION_PILLARS } from '../data/journal';
import { Droplets, Sparkles, Flame, Clock, MapPin, Compass, CheckCircle2 } from 'lucide-react';

const ICONS_MAP: Record<string, React.ReactNode> = {
  Droplets: <Droplets className="w-5 h-5 text-[#C5A059]" />,
  Sparkles: <Sparkles className="w-5 h-5 text-[#C5A059]" />,
  Flame: <Flame className="w-5 h-5 text-[#C5A059]" />,
  Clock: <Clock className="w-5 h-5 text-[#C5A059]" />,
};

const TERROIRS = [
  {
    region: 'Solan, Himachal Pradesh',
    altitude: '2,200m Elevation',
    climate: 'Sub-Alpine & Glacial',
    spirit: 'Amrutayus Single Malt',
    description: 'Crisp mountain air and pristine glacial aquifers slow down yeast fermentation, creating delicate floral and honeyed esters.'
  },
  {
    region: 'Nilgiri Hills, Tamil Nadu',
    altitude: '1,800m Elevation',
    climate: 'Cloud Forest & Monsoons',
    spirit: 'Nilgiri Botanical Craft Gin',
    description: 'Surrounded by high-grown tea plantations, native cardamom pods, and Gondhoraj lime orchards in the Western Ghats bio-reserve.'
  },
  {
    region: 'Mandovi Estuary, Goa',
    altitude: 'Sea Level Coastal',
    climate: 'Tropical Maritime',
    spirit: 'Mandovi Solera Aged Rum',
    description: 'High humidity and warm coastal sea breezes accelerate Solera wood exchange, imparting natural sea-salt caramel notes.'
  },
  {
    region: 'Thar Desert, Rajasthan',
    altitude: '350m Elevation',
    climate: 'Extreme 45°C Summer Swings',
    spirit: 'Rajwada Royal Reserve 15-Yr',
    description: 'Massive diurnal temperature fluctuations force the single malt deep into Spanish Oloroso sherry cask pores.'
  }
];

export const DistillationStory: React.FC = () => {
  const [selectedPillar, setSelectedPillar] = useState(0);

  return (
    <section id="distillation-story" className="py-20 bg-[#080808] relative overflow-hidden">
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#C5A059]/8 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#C5A059]/30 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            Grain to Glass Mastery
          </div>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#f5f2ed]">
            The Art of Indian Alchemy
          </h2>
          <p className="font-cormorant text-xl text-[#C5A059] italic">
            "We do not emulate the West; we distill the soul of the Indian subcontinent."
          </p>
          <p className="text-sm text-[#9a9a9a] leading-relaxed max-w-2xl mx-auto">
            From the snow-melt runoff of the high Himalayas to the humid coastal barrels of Goa, discover how indigenous botanicals and dynamic climate aging redefine global spirits.
          </p>
        </div>

        {/* 4-Stage Interactive Process Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-20">
          {/* Left Column: Interactive Pillar Step Tabs */}
          <div className="lg:col-span-5 space-y-3">
            {DISTILLATION_PILLARS.map((pillar, idx) => {
              const isActive = selectedPillar === idx;
              return (
                <div
                  key={pillar.step}
                  onClick={() => setSelectedPillar(idx)}
                  className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#141414] border-[#C5A059] shadow-xl shadow-[#C5A059]/10'
                      : 'bg-[#0e0e0e] border-white/5 hover:border-white/20 hover:bg-[#141414]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isActive ? 'bg-[#C5A059]/20 border border-[#C5A059]' : 'bg-[#181818]'
                      }`}>
                        {ICONS_MAP[pillar.icon]}
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#C5A059] font-mono font-bold">
                          Step {pillar.step}
                        </span>
                        <h4 className="text-base font-serif-luxury font-bold text-[#f5f2ed]">
                          {pillar.title}
                        </h4>
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <p className="mt-3 text-xs text-[#9a9a9a] leading-relaxed animate-fadeIn">
                      {pillar.description}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Stage Spotlight Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl overflow-hidden border border-[#C5A059]/30 shadow-2xl h-[420px] group bg-[#141414]">
              <img
                src={DISTILLATION_PILLARS[selectedPillar].image}
                alt={DISTILLATION_PILLARS[selectedPillar].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10">
                <span className="text-[11px] font-semibold text-[#C5A059] uppercase tracking-wider">
                  {DISTILLATION_PILLARS[selectedPillar].subtitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif-luxury font-bold text-[#f5f2ed] mt-1">
                  {DISTILLATION_PILLARS[selectedPillar].title}
                </h3>
                <p className="text-xs text-[#c5c9d6] mt-2 leading-relaxed">
                  {DISTILLATION_PILLARS[selectedPillar].description}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Indian Terroir Map & Micro-Climates */}
        <div className="mt-12 bg-[#0e0e0e] border border-[#C5A059]/20 rounded-3xl p-8 sm:p-10 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs text-[#C5A059] uppercase font-bold tracking-widest flex items-center gap-1.5">
                <MapPin className="w-4 h-4" /> Sub-Continental Provenance
              </div>
              <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#f5f2ed] mt-1">
                The 4 Distinct Indian Terroirs
              </h3>
            </div>
            <p className="text-xs text-[#9a9a9a] max-w-md">
              India's dramatic geography spans alpine freezing winters to tropical monsoons, creating unique aging dynamics found nowhere else on earth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TERROIRS.map((t, i) => (
              <div key={i} className="p-5 rounded-2xl bg-[#141414] border border-white/5 hover:border-[#C5A059]/40 transition-all space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#C5A059]/15 text-[#C5A059] font-semibold">
                    {t.altitude}
                  </span>
                  <span className="text-[11px] text-[#717171]">{t.climate}</span>
                </div>
                <h4 className="font-serif-luxury text-base font-bold text-[#f5f2ed]">
                  {t.region}
                </h4>
                <div className="text-xs text-[#C5A059] font-medium">
                  {t.spirit}
                </div>
                <p className="text-xs text-[#9a9a9a] leading-relaxed">
                  {t.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
