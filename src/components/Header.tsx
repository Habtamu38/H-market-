import { Language, CartItem, Product } from '../types';
import { Search, ShoppingBag, Heart, User, Menu, Globe, Phone, AlertCircle, Sun, Moon } from 'lucide-react';
import { translations } from '../translations';
import { CATEGORIES } from '../data';

interface HeaderProps {
  lang: Language;
  onSetLang: (lang: Language) => void;
  currentView: string;
  onSetView: (view: any) => void;
  cart: CartItem[];
  wishlist: Product[];
  searchQuery: string;
  onSetSearchQuery: (query: string) => void;
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  isLoggedIn?: boolean;
  profile?: { name: string; email: string };
  hotlinePhone?: string;
  theme?: 'light' | 'dark';
  onToggleTheme?: () => void;
}

export default function Header({
  lang,
  onSetLang,
  currentView,
  onSetView,
  cart,
  wishlist,
  searchQuery,
  onSetSearchQuery,
  selectedCategory,
  onSelectCategory,
  isLoggedIn = false,
  profile,
  hotlinePhone = '+251 938 680 030',
  theme = 'light',
  onToggleTheme,
}: HeaderProps) {
  const t = translations[lang];
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0F172A] text-white shadow-lg">
      {/* Top Banner Contact bar */}
      <div className="border-b border-slate-800 bg-slate-950 px-4 py-1.5 text-xs text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-4 text-[11px] font-medium text-slate-400">
            <span>{lang === 'am' ? 'የኢትዮጵያ ቀዳሚ የኦንላይን ገበያ' : 'Ethiopia\'s Leading Online Marketplace'}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Today's Deals Ticker */}
            <button
              onClick={() => onSetView('deals')}
              className="hidden items-center gap-1 font-semibold text-amber-400 hover:text-amber-300 transition-colors sm:flex"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
              </span>
              <span>{t.deals}</span>
            </button>

            {/* Language Selector */}
            <button
              onClick={() => onSetLang(lang === 'en' ? 'am' : 'en')}
              className="flex items-center gap-1 hover:text-white transition-colors font-semibold"
            >
              <Globe className="h-3.5 w-3.5 text-blue-500" />
              <span>{lang === 'en' ? 'አማርኛ 🇪🇹' : 'English 🇬🇧'}</span>
            </button>

            {/* Theme Toggle option */}
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 rounded-md px-2 py-1 text-slate-300 hover:text-white hover:bg-slate-800/40 transition-all font-semibold"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>{lang === 'am' ? 'ብርሃን' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-indigo-400" />
                  <span>{lang === 'am' ? 'ጨለማ' : 'Dark'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="px-4 py-4 md:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          
          {/* Logo */}
          <div
            onClick={() => {
              onSetView('home');
              onSelectCategory(null);
            }}
            className="flex cursor-pointer items-center gap-2 shrink-0"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#2563EB] font-sans text-xl font-bold text-[#F59E0B]">
              H
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">
              H-MARKET
            </span>
          </div>

          {/* Search Bar */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSetSearchQuery(e.target.value);
                if (currentView !== 'shop') onSetView('shop');
              }}
              className="w-full py-2.5 px-5 rounded-full bg-white/10 border border-white/20 text-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#2563EB] transition-all"
              placeholder={t.searchPlaceholder}
            />
            <Search className="absolute top-3.5 left-4.5 h-4 w-4 text-white/60" />
          </div>

          {/* Icon Navigation Actions */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Shop Shortcut */}
            <button
              onClick={() => {
                onSetView('shop');
                onSelectCategory(null);
              }}
              className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition-colors ${
                currentView === 'shop' ? 'text-blue-400 bg-slate-800' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.shop}
            </button>

            {/* Wishlist Shortcut */}
            <button
              onClick={() => onSetView('wishlist')}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              title={t.wishlist}
            >
              <Heart className="h-5.5 w-5.5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Shortcut */}
            <button
              onClick={() => onSetView('cart')}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              title={t.cart}
            >
              <ShoppingBag className="h-5.5 w-5.5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account Shortcut */}
            <button
              onClick={() => onSetView('account')}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-slate-800 relative ${
                currentView === 'account' ? 'text-blue-400 bg-slate-800' : 'text-slate-300 hover:text-white'
              }`}
              title={t.myAccount}
            >
              {isLoggedIn && profile?.name ? (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white uppercase shadow-xs">
                  {profile.name[0]}
                </div>
              ) : (
                <User className="h-5.5 w-5.5" />
              )}
              {isLoggedIn && (
                <span className="absolute bottom-1 right-1 h-2 w-2 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Categories Horizontal Subheader */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 shadow-xs">
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto text-xs font-bold uppercase tracking-wider text-gray-500 no-scrollbar">
          <button
            onClick={() => {
              onSelectCategory(null);
              onSetView('shop');
            }}
            className={`shrink-0 pb-1 transition-all ${
              selectedCategory === null && currentView === 'shop'
                ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-black'
                : 'text-gray-500 hover:text-gray-900 hover:border-b hover:border-gray-300'
            }`}
          >
            {t.allCategories}
          </button>
          
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                onSetView('shop');
              }}
              className={`shrink-0 pb-1 transition-all ${
                selectedCategory === cat.id && currentView === 'shop'
                  ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-black'
                  : 'text-gray-500 hover:text-gray-900 hover:border-b hover:border-gray-300'
              }`}
            >
              {lang === 'am' ? cat.nameAm : cat.nameEn}
            </button>
          ))}
          
          {/* Quick links */}
          <span className="ml-auto hidden h-4 w-[1px] bg-gray-200 md:block" />
          
          <button
            onClick={() => onSetView('faq')}
            className={`shrink-0 pb-1 transition-all ${
              currentView === 'faq'
                ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-black'
                : 'text-gray-500 hover:text-gray-900 hover:border-b hover:border-gray-300'
            }`}
          >
            {t.faq}
          </button>
          <button
            onClick={() => onSetView('about')}
            className={`shrink-0 pb-1 transition-all ${
              currentView === 'about'
                ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-black'
                : 'text-gray-500 hover:text-gray-900 hover:border-b hover:border-gray-300'
            }`}
          >
            {t.aboutUs}
          </button>
          <button
            onClick={() => onSetView('contact')}
            className={`shrink-0 pb-1 transition-all ${
              currentView === 'contact'
                ? 'text-[#2563EB] border-b-2 border-[#2563EB] font-black'
                : 'text-gray-500 hover:text-gray-900 hover:border-b hover:border-gray-300'
            }`}
          >
            {t.contactUs}
          </button>
        </div>
      </div>
    </header>
  );
}
