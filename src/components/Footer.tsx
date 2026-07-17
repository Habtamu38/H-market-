import { Language } from '../types';
import { translations } from '../translations';
import { CATEGORIES } from '../data';
import { Send, Phone, Mail, MapPin, ShieldCheck, Heart, Smartphone } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onSetView: (view: any) => void;
  onSelectCategory: (cat: string | null) => void;
  hotlinePhone?: string;
  telebirrPhone?: string;
  showroomAddr?: string;
}

export default function Footer({
  lang,
  onSetView,
  onSelectCategory,
  hotlinePhone = '+251 938 680 030',
  telebirrPhone = '0938680030',
  showroomAddr = 'Bole Road, Addis Ababa',
}: FooterProps) {
  const t = translations[lang];

  return (
    <footer className="w-full bg-gray-50 text-gray-600 border-t border-gray-100">
      {/* Upper Info Row */}
      <div className="border-b border-gray-200/60 bg-white px-4 py-8">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-[#2563EB] shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {lang === 'am' ? '100% ኦሪጅናል' : '100% Genuine'}
              </h4>
              <p className="text-[11px] text-gray-400">
                {lang === 'am' ? 'የዋስትና ማረጋገጫ የታከለበት' : 'All items with official warranty'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-8 w-8 text-[#2563EB] shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {lang === 'am' ? 'ፈጣን ማድረሻ' : 'Free Express Delivery'}
              </h4>
              <p className="text-[11px] text-gray-400">
                {lang === 'am' ? 'በአዲስ አበባ በ 1-2 ሰዓት ውስጥ' : 'Addis Ababa in 1-2 Hours'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-8 w-8 text-[#2563EB] shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {lang === 'am' ? 'ምርጥ ድጋፍ' : 'Active Support'}
              </h4>
              <p className="text-[11px] text-gray-400">
                {lang === 'am' ? 'ስልክ እና ቴሌግራም @On838' : 'Call or reach via Telegram @On838'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Heart className="h-8 w-8 text-[#2563EB] shrink-0" fill="currentColor" />
            <div>
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                {lang === 'am' ? 'ታማኝ ሱቅ' : 'Trusted Choice'}
              </h4>
              <p className="text-[11px] text-gray-400">
                {lang === 'am' ? 'ለኢትዮጵያውያን የኤሌክትሮኒክስ መሪ' : 'Premium Electronics Provider'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Column 1: Company Logo & Pitch */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] font-sans text-lg font-bold text-[#F59E0B]">
                H
              </div>
              <span className="font-sans text-base font-black tracking-tight text-slate-900 uppercase">
                H-Market
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              {lang === 'am'
                ? 'H-Market ጥራት ያላቸውን ላፕቶፖች፣ ስልኮች፣ ስማርት ሰዓቶች እና የተለያዩ የኤሌክትሮኒክስ እቃዎችን በዋስትና እና በታማኝነት የሚያቀርብሎት መሪ መደብር ነው።'
                : 'H-Market is your trusted partner for high-end laptops, smartphones, accessories, and tech items. Delivering excellence and original brands with real warranties.'}
            </p>
            {/* Telegram Contact Badge */}
            <a
              href="https://t.me/On838"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB]/10 px-4 py-2.5 text-xs font-semibold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === 'am' ? 'ቴሌግራም፦ @On838' : 'Join our Telegram @On838'}</span>
            </a>
          </div>

          {/* Column 2: Categories */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">
              {t.categories}
            </h3>
            <ul className="space-y-2.5 text-xs">
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onSetView('shop');
                    }}
                    className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium"
                  >
                    {lang === 'am' ? cat.nameAm : cat.nameEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">
              {lang === 'am' ? 'ፈጣን አገናኞች' : 'Quick Links'}
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button onClick={() => onSetView('deals')} className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium">
                  {t.deals}
                </button>
              </li>
              <li>
                <button onClick={() => onSetView('faq')} className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium">
                  {t.faq}
                </button>
              </li>
              <li>
                <button onClick={() => onSetView('about')} className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium">
                  {t.aboutUs}
                </button>
              </li>
              <li>
                <button onClick={() => onSetView('contact')} className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium">
                  {t.contactUs}
                </button>
              </li>
              <li>
                <button onClick={() => onSetView('policies')} className="hover:text-[#2563EB] transition-colors text-gray-500 font-medium">
                  {t.policies}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact info */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-bold text-slate-900 uppercase tracking-wider">
              {lang === 'am' ? 'የእውቂያ መረጃ' : 'Contact Information'}
            </h3>
            <div className="space-y-3.5 text-xs text-gray-500">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 text-[#2563EB] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-slate-800 font-bold">{hotlinePhone}</span>
                  <span className="text-gray-400">{lang === 'am' ? 'የጥሪ ማእከል' : 'Hotline'}</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 text-[#2563EB] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-slate-800 font-medium">info@hmarket.com</span>
                  <span className="text-gray-400">Email</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 text-[#2563EB] shrink-0" />
                <div className="flex flex-col">
                  <span className="text-slate-800 font-medium">{showroomAddr}</span>
                  <span className="text-gray-400">{lang === 'am' ? 'ዋና ማሳያ ክፍል' : 'Main Showroom'}</span>
                </div>
              </div>
              <div className="rounded-xl bg-blue-50/50 border border-blue-100 p-3 flex items-center gap-3">
                <Smartphone className="h-4.5 w-4.5 text-blue-600 shrink-0" />
                <div className="text-left">
                  <span className="block text-[9px] font-extrabold text-blue-600 uppercase tracking-wider">Telebirr Wallet</span>
                  <span className="block text-xs font-black text-slate-800 tracking-wider">{telebirrPhone}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom / Copyright */}
        <div className="mt-12 border-t border-gray-200 pt-6 text-center text-[11px] text-gray-400">
          <p>
            Copyright © 2026 H-Market. {lang === 'am' ? 'መብቱ በህግ የተጠበቀ ነው።' : 'All rights reserved.'}
          </p>
          <p className="mt-1">
            {lang === 'am' ? 'በፍቅር እና በጥንቃቄ የተሰራ የኤሌክትሮኒክስ መገበያያ ድህረ ገጽ።' : 'Designed with precision as a highly professional electronics experience.'}
          </p>
        </div>
      </div>
    </footer>
  );
}
