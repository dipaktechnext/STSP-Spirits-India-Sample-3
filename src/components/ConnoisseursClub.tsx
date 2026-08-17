import React, { useState } from 'react';
import { Crown, Sparkles, CheckCircle2, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

export const ConnoisseursClub: React.FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [interest, setInterest] = useState('Single Malt Casks');
  const [enrolled, setEnrolled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEnrolled(true);
  };

  return (
    <section id="connoisseurs-club" className="py-20 bg-[#080808] relative overflow-hidden">
      {/* Golden halo background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#C5A059]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative">
        <div className="bg-[#0e0e0e] border border-[#C5A059]/40 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Club Narrative (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#181818] border border-[#C5A059]/40 text-[#C5A059] text-xs font-semibold uppercase tracking-wider">
                <Crown className="w-4 h-4 text-[#C5A059]" />
                STSP Sovereign Connoisseurs Guild
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif-luxury font-bold text-[#f5f2ed] leading-tight">
                Private Cask Allocations & Rare Bottlings
              </h2>

              <p className="text-sm text-[#9a9a9a] leading-relaxed">
                Join our intimate inner circle of 1,000 collectors. Receive guaranteed annual allocations of numbered single-cask releases, invitations to distillery barrel tastings in Solan, and bespoke bottle engraving services.
              </p>

              {/* VIP Benefits list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#c5c9d6] pt-2">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Early 48-Hour Cask Pre-Orders</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Complimentary Luxury Box Packaging</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>VIP Invitations to Master Blender Tables</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Direct Sommelier Concierge Access</span>
                </div>
              </div>
            </div>

            {/* Right: Enrollment Card (5 cols) */}
            <div className="lg:col-span-5 bg-[#141414] border border-[#C5A059]/30 rounded-2xl p-6 shadow-xl">
              {enrolled ? (
                <div className="text-center py-8 space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif-luxury font-bold text-[#f5f2ed]">
                    Welcome to the Sovereign Guild
                  </h3>
                  <p className="text-xs text-[#9a9a9a] max-w-xs mx-auto">
                    A private allocation invitation and member credential have been dispatched to <strong className="text-[#C5A059]">{email}</strong>.
                  </p>
                  <button
                    onClick={() => setEnrolled(false)}
                    className="text-xs text-[#C5A059] underline hover:text-[#d4b57a]"
                  >
                    Enroll another member
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-bold text-[#f5f2ed]">
                      Request Guild Membership
                    </h3>
                    <p className="text-xs text-[#717171]">
                      Complimentary entry for distinguished connoisseurs (21+).
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Maharana Pratap / Vikram Roy"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1">
                      Connoisseur Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@luxurycellar.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#717171] focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#C5A059] font-semibold mb-1">
                      Primary Spirit Focus
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Single Malt Casks">Rare Indian Single Malt Casks</option>
                      <option value="Botanical Craft Gins">Limited Botanical Craft Gins</option>
                      <option value="Solera Dark Rums">Vintage Solera Dark Rums</option>
                      <option value="All Master Distillations">All Master Distillations</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#C5A059] hover:bg-[#d4b57a] text-[#0a0a0a] font-bold text-xs uppercase tracking-[0.15em] rounded-xl transition-all hover:shadow-lg hover:shadow-[#C5A059]/25 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Request Private Allocation</span>
                    <ArrowRight className="w-4 h-4 text-[#0a0a0a]" />
                  </button>

                  <p className="text-[10px] text-[#717171] text-center">
                    Zero spam. Only private release notices & allocation allotments.
                  </p>
                </form>
              )}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
