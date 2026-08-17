import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  MapPin,
  Sparkles,
  BookOpen,
  Award,
  Flame,
  Wine
} from 'lucide-react';
import { INDIAN_STATES_COMPLIANCE } from '../data/compliance';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  cartTotal: number;
  wishlistCount: number;
  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
  openAgeModal: () => void;
  userState: string;
  onSelectCategory?: (category: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  cartCount,
  cartTotal,
  wishlistCount,
  openCart,
  openWishlist,
  openSearch,
  openAgeModal,
  userState,
  onSelectCategory
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [spiritDropdownOpen, setSpiritDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const stateInfo = INDIAN_STATES_COMPLIANCE[userState] || INDIAN_STATES_COMPLIANCE['Karnataka'];

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Spirits & Shop', hasDropdown: true },
    { id: 'story', label: 'Distillation Story' },
    { id: 'journal', label: 'Cocktails & Journal' },
    { id: 'awards', label: 'Accolades' },
    { id: 'compliance', label: 'State Excise' },
  ];

  const spiritCategories = [
    { name: 'All Spirits', icon: Wine },
    { name: 'Single Malt Whisky', icon: Flame },
    { name: 'Botanical Craft Gin', icon: Sparkles },
    { name: 'Heritage Aged Rum', icon: Wine },
    { name: 'Himalayan Glacial Vodka', icon: Sparkles },
    { name: 'Deccan Vintage Brandy', icon: Wine },
    { name: 'Limited Reserve Decanters', icon: Award },
  ];

  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setSpiritDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategorySelect = (catName: string) => {
    setActiveTab('shop');
    if (onSelectCategory) {
      if (catName === 'All Spirits') onSelectCategory('All');
      else if (catName.includes('Whisky')) onSelectCategory('Whisky');
      else if (catName.includes('Gin')) onSelectCategory('Gin');
      else if (catName.includes('Rum')) onSelectCategory('Rum');
      else if (catName.includes('Vodka')) onSelectCategory('Vodka');
      else if (catName.includes('Brandy')) onSelectCategory('Brandy');
      else if (catName.includes('Limited')) onSelectCategory('Limited Edition');
    }
    setSpiritDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#C5A059]/20 py-3 shadow-xl shadow-black/60'
          : 'bg-gradient-to-b from-[#0a0a0a]/90 via-[#0a0a0a]/60 to-transparent py-4.5 border-b border-white/5'
      }`}
    >
      {/* Top micro announcement bar */}
      <div className="hidden lg:flex items-center justify-between max-w-7xl mx-auto px-6 pb-2 text-[11px] text-[#9a9a9a] border-b border-[#C5A059]/10 mb-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-[#C5A059] font-medium">
            <Sparkles className="w-3 h-3 text-[#C5A059]" /> Handcrafted in India with Himalayan Glacier Waters
          </span>
          <span className="text-[#333333]">•</span>
          <span>Compliant with State Excise Regulations 2026</span>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={openAgeModal}
            className="flex items-center gap-1.5 text-xs text-[#f5f2ed] hover:text-[#C5A059] transition-colors cursor-pointer bg-[#141414] px-2.5 py-0.5 rounded-full border border-[#C5A059]/25"
          >
            <MapPin className="w-3 h-3 text-[#C5A059]" />
            <span>Delivering to: <strong className="text-[#C5A059]">{userState} ({stateInfo.minAge}+)</strong></span>
            <span className="text-[10px] text-[#937435] underline ml-1">Change</span>
          </button>
          <span className="text-[#333333]">•</span>
          <span>Toll-Free Concierge: 1800-STSP-SPIRIT</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left: Mobile Menu Trigger & Main Links */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#f5f2ed] hover:text-[#C5A059] transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo & Crest */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 cursor-pointer group text-left"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#242018] to-[#101010] border border-[#C5A059]/60 flex items-center justify-center shadow-md shadow-[#C5A059]/15 group-hover:border-[#C5A059] transition-all">
              <span className="font-serif-luxury text-base font-bold gold-gradient-text tracking-widest">
                ST
              </span>
            </div>
            <div>
              <div className="font-serif-luxury text-lg sm:text-xl font-bold tracking-[0.18em] text-[#f5f2ed] group-hover:text-[#C5A059] transition-colors flex items-center gap-1.5">
                STSP <span className="gold-gradient-text">SPIRITS</span>
              </div>
              <div className="text-[9px] tracking-[0.35em] text-[#9a9a9a] font-semibold uppercase -mt-0.5">
                India • Master Distillers
              </div>
            </div>
          </button>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => (
            <div key={link.id} className="relative group">
              <button
                onClick={() => {
                  if (link.id === 'shop') {
                    handleNavClick('shop');
                  } else {
                    handleNavClick(link.id);
                  }
                }}
                onMouseEnter={() => link.hasDropdown && setSpiritDropdownOpen(true)}
                className={`px-3.5 py-2 rounded-lg text-xs tracking-wider uppercase font-medium transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                  activeTab === link.id
                    ? 'text-[#C5A059] bg-[#161616] border border-[#C5A059]/30 shadow-sm'
                    : 'text-[#c5c5c5] hover:text-[#f5f2ed] hover:bg-white/5'
                }`}
              >
                {link.label}
              </button>

              {/* Dropdown Menu for Spirits */}
              {link.hasDropdown && spiritDropdownOpen && (
                <div
                  onMouseEnter={() => setSpiritDropdownOpen(true)}
                  onMouseLeave={() => setSpiritDropdownOpen(false)}
                  className="absolute top-full left-0 mt-1 w-64 bg-[#121212] border border-[#C5A059]/30 rounded-xl p-2 shadow-2xl backdrop-blur-xl z-50 animate-fadeIn"
                >
                  <div className="text-[10px] uppercase font-semibold text-[#C5A059] px-3 py-1.5 tracking-wider border-b border-white/5">
                    Curated Spirit Portfolio
                  </div>
                  <div className="py-1">
                    {spiritCategories.map((cat, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleCategorySelect(cat.name)}
                        className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#e5e5e5] hover:text-[#C5A059] hover:bg-[#1c1c1c] transition-colors flex items-center justify-between cursor-pointer"
                      >
                        <span className="flex items-center gap-2">
                          <cat.icon className="w-3.5 h-3.5 text-[#C5A059]" />
                          {cat.name}
                        </span>
                        <span className="text-[10px] text-[#717171]">→</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right: Actions (Search, State Badge on Mobile, Wishlist, Cart) */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick State indicator (Mobile) */}
          <button
            onClick={openAgeModal}
            className="lg:hidden p-2 rounded-lg bg-[#141414] border border-[#C5A059]/30 text-[#C5A059] text-xs flex items-center gap-1"
            title="Change State Delivery"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span className="text-[11px] font-semibold">{userState.substring(0, 2).toUpperCase()}</span>
          </button>

          {/* Search Trigger */}
          <button
            onClick={openSearch}
            className="p-2.5 rounded-full text-[#c5c5c5] hover:text-[#C5A059] hover:bg-[#161616] border border-transparent hover:border-[#C5A059]/20 transition-all cursor-pointer"
            aria-label="Search spirits"
            title="Search Spirits (Cmd+K)"
          >
            <Search className="w-4.5 h-4.5" />
          </button>

          {/* Wishlist Trigger */}
          <button
            onClick={openWishlist}
            className="relative p-2.5 rounded-full text-[#c5c5c5] hover:text-[#C5A059] hover:bg-[#161616] border border-transparent hover:border-[#C5A059]/20 transition-all cursor-pointer"
            aria-label="View wishlist"
            title="Wishlist"
          >
            <Heart className="w-4.5 h-4.5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#C5A059] text-[#0a0a0a] text-[10px] font-bold flex items-center justify-center shadow-md">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Shopping Cart Drawer Trigger */}
          <button
            onClick={openCart}
            className="relative flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#1c1c1c] to-[#121212] border border-[#C5A059]/40 text-[#f5f2ed] hover:border-[#C5A059] hover:shadow-lg hover:shadow-[#C5A059]/20 transition-all cursor-pointer group"
            aria-label="Shopping Cart"
          >
            <div className="relative">
              <ShoppingBag className="w-4.5 h-4.5 text-[#C5A059] group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-[#C5A059] text-[#0a0a0a] text-[9px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
            <div className="hidden sm:block text-left text-xs">
              <div className="text-[10px] text-[#9a9a9a] font-medium leading-none">Your Bar</div>
              <div className="font-semibold text-[#f5f2ed] text-[11px] leading-tight">
                {cartTotal > 0 ? `₹${cartTotal.toLocaleString('en-IN')}` : 'Empty'}
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[72px] bg-[#0a0a0a]/98 border-b border-[#C5A059]/30 shadow-2xl p-5 backdrop-blur-2xl max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium uppercase tracking-wider transition-colors flex items-center justify-between ${
                  activeTab === link.id
                    ? 'bg-[#181818] text-[#C5A059] border border-[#C5A059]/30'
                    : 'text-[#e5e5e5] hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#717171]">→</span>
              </button>
            ))}

            {/* Mobile Category Quick Links */}
            <div className="pt-3 mt-2 border-t border-white/10">
              <div className="text-xs font-semibold text-[#C5A059] uppercase tracking-wider mb-2 px-2">
                Filter By Spirits Category
              </div>
              <div className="grid grid-cols-2 gap-2">
                {spiritCategories.slice(1).map((cat, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCategorySelect(cat.name)}
                    className="p-2.5 rounded-lg bg-[#141414] border border-[#C5A059]/15 text-left text-xs text-[#c5c5c5] hover:text-[#C5A059] hover:border-[#C5A059]/40 flex items-center gap-2"
                  >
                    <cat.icon className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                    <span className="truncate">{cat.name.replace('STSP ', '')}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile State verification switcher */}
            <div className="pt-4 mt-2 border-t border-white/10 flex items-center justify-between text-xs text-[#9a9a9a] px-2">
              <span>Jurisdiction: <strong className="text-[#C5A059]">{userState} ({stateInfo.minAge}+)</strong></span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openAgeModal();
                }}
                className="text-[#C5A059] underline text-xs font-medium"
              >
                Change State
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
