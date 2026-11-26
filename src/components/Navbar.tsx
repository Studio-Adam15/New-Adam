import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Globe, Phone, Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/brandingData';
import { MagneticButton } from './motion/SpatialPrimitives';

export type AppPage = 'home' | 'portfolio';

interface NavbarProps {
  lang: Language;
  currentPage: AppPage;
  onNavigate: (page: AppPage, hash?: string) => void;
  onToggleLang: () => void;
  onOpenInquiry: (initialPackage?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentPage,
  onNavigate,
  onToggleLang,
  onOpenInquiry,
}) => {
  const isAr = lang === 'ar';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks: Array<{
    id: string;
    page: AppPage;
    hash?: string;
    label: string;
  }> = [
    { id: 'portfolio', page: 'portfolio', label: isAr ? 'معرض الأعمال' : 'Portfolio' },
    { id: 'pricing', page: 'home', hash: '#pricing', label: isAr ? 'عرض الافتتاح' : 'Launch Offer' },
    { id: 'services', page: 'home', hash: '#services', label: isAr ? 'خدماتنا' : 'Services' },
    { id: 'calculator', page: 'home', hash: '#calculator', label: isAr ? 'الحاسبة' : 'Calculator' },
    { id: 'packages', page: 'home', hash: '#packages', label: isAr ? 'الباقات' : 'Packages' },
  ];

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    page: AppPage,
    hash?: string
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#182321]/88 backdrop-blur-2xl border-b border-[#A8CFC0]/18 shadow-[0_12px_36px_-15px_rgba(8,16,15,0.88)]'
          : 'bg-[#124E52]/45 backdrop-blur-md border-b border-[#F5F0E6]/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 lg:h-[70px] flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Compact Single-Line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center gap-2 text-[#FCFAF6] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8CFC0] rounded-lg"
        >
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#A8CFC0] via-[#287A76] to-[#124E52] flex items-center justify-center shadow-[0_0_16px_rgba(168,207,192,0.35)] border border-[#FCFAF6]/25 shrink-0"
          >
            <span className="w-2.5 h-2.5 rounded-sm bg-[#FCFAF6] rotate-45" />
          </span>
          <span className="font-black text-[13px] min-[375px]:text-sm sm:text-lg tracking-tight text-[#FCFAF6] whitespace-nowrap">
            STUDIO ADAM
          </span>
        </a>

        {/* Zone 2: Desktop Liquid Glass Navigation Capsule */}
        <nav
          aria-label={isAr ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden lg:flex items-center gap-1 p-1.5 rounded-full liquid-glass-pill"
        >
          {navLinks.map((link) => {
            const isActivePortfolio = link.page === 'portfolio' && currentPage === 'portfolio';
            return (
              <a
                key={link.id}
                href={link.page === 'portfolio' ? '/portfolio' : link.hash || '/'}
                onClick={(e) => handleLinkClick(e, link.page, link.hash)}
                className={`relative px-4 py-1.5 rounded-full text-xs xl:text-sm font-bold transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A8CFC0] ${
                  isActivePortfolio
                    ? 'text-[#FCFAF6] bg-[#287A76]/45 shadow-[inset_0_1px_0_rgba(252,250,246,0.28)]'
                    : 'text-[#F5F0E6]/80 hover:text-[#FCFAF6] hover:bg-[#FCFAF6]/8'
                }`}
              >
                {link.label}
                {isActivePortfolio && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#A8CFC0] to-transparent"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Primary CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <button
            onClick={onToggleLang}
            type="button"
            className="inline-flex items-center justify-center gap-1 h-9 px-2.5 sm:px-3 text-[11px] sm:text-xs font-extrabold text-[#F5F0E6]/90 hover:text-[#FCFAF6] bg-[#FCFAF6]/[0.08] hover:bg-[#287A76]/35 border border-[#F5F0E6]/15 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#A8CFC0]"
            aria-label={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            <Globe className="w-3.5 h-3.5 text-[#A8CFC0] shrink-0" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          <MagneticButton
            type="button"
            onClick={() => onOpenInquiry(isAr ? 'باقة انطلاقة (عرض الافتتاح)' : 'Launch Package (Opening Special)')}
            className="hidden min-[360px]:inline-flex items-center justify-center gap-1 h-9 sm:h-10 px-3 sm:px-5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-[11px] sm:text-xs font-black shadow-[0_0_20px_rgba(168,207,192,0.24)] hover:shadow-[0_0_28px_rgba(168,207,192,0.42)] active:scale-95 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8CFC0]"
          >
            <span>{isAr ? 'احجز الآن' : 'Book Now'}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#124E52] shrink-0" />
          </MagneticButton>

          {/* Mobile Menu Toggle (clean fit on 320px+ with >=38px tap target) */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full bg-[#FCFAF6]/[0.08] border border-[#F5F0E6]/18 text-[#FCFAF6] hover:bg-[#287A76]/35 transition-colors cursor-pointer shrink-0"
            aria-label={isMobileMenuOpen ? (isAr ? 'إغلاق القائمة' : 'Close menu') : (isAr ? 'فتح القائمة' : 'Open menu')}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
          </button>
        </div>
      </div>

      {/* Compact Liquid Glass Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#A8CFC0]/18 bg-gradient-to-b from-[#124E52]/98 to-[#182321]/98 backdrop-blur-2xl"
          >
            <div className="px-4 py-4 space-y-3.5">
              {/* Primary Mobile Booking Action */}
              <button
                type="button"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenInquiry(isAr ? 'باقة انطلاقة (عرض الافتتاح)' : 'Launch Package (Opening Special)');
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#F5F0E6] text-[#182321] text-xs font-black flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(168,207,192,0.28)] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-[#124E52]" />
                <span>{isAr ? 'احجز باقة انطلاقة — 25 دينار' : 'Book Launch Offer — 25 JOD'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => {
                  const isActivePortfolio = link.page === 'portfolio' && currentPage === 'portfolio';
                  return (
                    <a
                      key={link.id}
                      href={link.page === 'portfolio' ? '/portfolio' : link.hash || '/'}
                      onClick={(e) => handleLinkClick(e, link.page, link.hash)}
                      className={`min-h-[42px] px-3 py-2 text-xs font-extrabold border rounded-xl transition-colors flex items-center justify-center text-center ${
                        isActivePortfolio
                          ? 'bg-[#287A76] text-[#FCFAF6] border-[#A8CFC0]/60'
                          : 'text-[#F5F0E6] bg-[#FCFAF6]/[0.06] border-[#F5F0E6]/14 hover:bg-[#287A76]/35'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <a
                  href="#reviews"
                  onClick={(e) => handleLinkClick(e, 'home', '#reviews')}
                  className="min-h-[42px] px-3 py-2 text-xs font-extrabold border rounded-xl transition-colors flex items-center justify-center text-center text-[#F5F0E6] bg-[#FCFAF6]/[0.06] border-[#F5F0E6]/14 hover:bg-[#287A76]/35"
                >
                  {isAr ? 'آراء العملاء' : 'Reviews'}
                </a>
              </div>

              <div className="pt-2.5 flex items-center justify-between border-t border-[#F5F0E6]/12 text-xs font-bold">
                <a
                  href={STUDIO_CONFIG.telUrl}
                  className="inline-flex items-center gap-1.5 text-[#F5F0E6]/85 hover:text-[#A8CFC0] min-h-[40px]"
                >
                  <Phone className="w-3.5 h-3.5 text-[#A8CFC0]" />
                  <span dir="ltr" className="font-mono tabular-nums">{STUDIO_CONFIG.phoneFormatted}</span>
                </a>

                <a
                  href={STUDIO_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#F5F0E6]/85 hover:text-[#A8CFC0] min-h-[40px]"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#A8CFC0]" />
                  <span dir="ltr">{STUDIO_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
