import React, { useState } from 'react';
import { ShieldAlert, Mail, MapPin, Phone, Instagram, Facebook, Twitter, Award, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavClick: (tab: string) => void;
  openAgeModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavClick, openAgeModal }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="bg-[#080808] border-t border-[#C5A059]/20 text-left relative overflow-hidden">
      {/* Statutory Health Warning Banner */}
      <div className="bg-[#0d0d0d] border-b border-[#C5A059]/20 py-4 px-4 text-center">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#C5A059]">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0" />
          <span>Statutory Warning: Consumption of alcohol is injurious to health. Be safe — don't drink and drive.</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand & Crest Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#141414] border border-[#C5A059]/60 flex items-center justify-center shadow-lg">
                <span className="font-serif-luxury text-base font-bold gold-gradient-text">
                  ST
                </span>
              </div>
              <div>
                <div className="font-serif-luxury text-xl font-bold tracking-widest text-[#f5f2ed]">
                  STSP <span className="gold-gradient-text">SPIRITS</span>
                </div>
                <div className="text-[9px] tracking-[0.3em] text-[#9a9a9a] font-semibold uppercase">
                  India • Master Distillers
                </div>
              </div>
            </div>

            <p className="text-xs text-[#9a9a9a] leading-relaxed max-w-sm">
              Raise the Spirit of India. Pioneers of artisanal high-altitude single malts, botanical Western Ghats gins, and solera aged rums crafted in harmony with ancient alchemical traditions.
            </p>

            <div className="pt-2 text-xs text-[#717171] space-y-1">
              <div>Govt. Excise License No: <span className="font-mono text-[#9a9a9a]">DL-STSP-EXC-2026/884</span></div>
              <div>FSSAI Central License: <span className="font-mono text-[#9a9a9a]">10026043000192</span></div>
            </div>
          </div>

          {/* Quick Links Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
              Spirits & Shop
            </h4>
            <ul className="space-y-2 text-xs text-[#9a9a9a]">
              <li>
                <button onClick={() => onNavClick('shop')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Single Malt Whisky
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('shop')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Botanical Craft Gin
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('shop')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Solera Aged Dark Rum
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('shop')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Glacial Craft Vodka
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('shop')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Collector Decanters
                </button>
              </li>
            </ul>
          </div>

          {/* Heritage & Exploration (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
              Heritage & Craft
            </h4>
            <ul className="space-y-2 text-xs text-[#9a9a9a]">
              <li>
                <button onClick={() => onNavClick('story')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Distillation Story
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('journal')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Cocktails & Pairings
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('awards')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Global Accolades
                </button>
              </li>
              <li>
                <button onClick={() => onNavClick('compliance')} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  State Excise Matrix
                </button>
              </li>
              <li>
                <button onClick={openAgeModal} className="hover:text-[#C5A059] transition-colors cursor-pointer">
                  Age Verification
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter & Concierge (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
              Sovereign Cellar Journal
            </h4>
            <p className="text-xs text-[#9a9a9a]">
              Subscribe for private allocations of numbered single-casks and invitations to private distillery masterclasses.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/40 rounded-xl text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>You are subscribed to private allocation notices.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="connoisseur@estate.com"
                  className="w-full bg-[#141414] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}

            <div className="pt-2 text-xs text-[#9a9a9a] space-y-1">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Concierge: 1800-STSP-SPIRIT (Toll Free)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Sommelier: cellar@stspspirits.in</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-[#717171]">
          <div>
            © 2026 STSP Spirits India Pvt. Ltd. All rights reserved. Craft Distilled in India.
          </div>
          <div className="flex flex-wrap gap-4 text-[#9a9a9a]">
            <a href="#compliance" onClick={() => onNavClick('compliance')} className="hover:text-[#C5A059]">Excise Compliance</a>
            <span>•</span>
            <a href="#responsible" onClick={openAgeModal} className="hover:text-[#C5A059]">Responsible Drinking</a>
            <span>•</span>
            <span className="hover:text-[#C5A059] cursor-pointer">Privacy & Security</span>
            <span>•</span>
            <span className="hover:text-[#C5A059] cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
