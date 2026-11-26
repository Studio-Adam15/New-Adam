import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Calculator,
  Check,
  MessageCircle,
  ArrowUpRight,
  Film,
  Layers,
  Globe,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/brandingData';
import { PORTFOLIO_VIDEOS, PORTFOLIO_DESIGNS, PORTFOLIO_WEBSITES } from '../data/portfolioData';
import {
  HeroOrbCanvas,
  LiquidGlassCard,
  MagneticButton,
  TextMaskReveal,
} from './motion/SpatialPrimitives';

interface HeroProps {
  lang: Language;
  onOpenInquiry: (initialPackage?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenInquiry }) => {
  const isAr = lang === 'ar';
  const [activeCardIndex, setActiveCardIndex] = useState<number>(2);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  const totalPortfolioCount =
    PORTFOLIO_VIDEOS.length + PORTFOLIO_DESIGNS.length + PORTFOLIO_WEBSITES.length;

  const spatialDeck = [
    {
      id: 'films',
      eyebrow: isAr ? 'أفلام إعلانية' : 'Commercial Films',
      value: `${PORTFOLIO_VIDEOS.length}`,
      unit: isAr ? 'إنتاج سينمائي' : 'UGC & Reels',
      desc: isAr ? 'إخراج ومونتاج يرفع الاحتفاظ' : 'High-retention video spots',
      icon: Film,
      href: '#portfolio',
      accent: 'from-[#287A76]/40 to-[#124E52]/20',
    },
    {
      id: 'designs',
      eyebrow: isAr ? 'حملات سوشيال' : 'Social Visuals',
      value: `${PORTFOLIO_DESIGNS.length}`,
      unit: isAr ? 'تصميم إعلاني' : 'Ad Campaigns',
      desc: isAr ? 'بوستات توقف التمرير فوراً' : 'Scroll-stopping feed craft',
      icon: Layers,
      href: '#portfolio',
      accent: 'from-[#A8CFC0]/25 to-[#287A76]/15',
    },
    {
      id: 'launch',
      eyebrow: isAr ? 'عرض الافتتاح' : 'Launch Offer',
      value: '25',
      unit: isAr ? 'دينار أردني' : 'JOD Only',
      desc: isAr ? 'لوجو + 10 بوستات + موقع مجاني' : 'Logo + 10 Posts + Free Site',
      icon: Sparkles,
      href: '#pricing',
      accent: 'from-[#A8CFC0]/35 via-[#287A76]/30 to-[#124E52]/20',
      featured: true,
    },
    {
      id: 'websites',
      eyebrow: isAr ? 'مواقع سريعة' : 'Web Platforms',
      value: `${PORTFOLIO_WEBSITES.length}+`,
      unit: isAr ? 'تجارب رقمية' : 'Flagship Sites',
      desc: isAr ? 'ربط مباشر بواتساب وإنستغرام' : 'Built for instant inquiries',
      icon: Globe,
      href: '#services',
      accent: 'from-[#F5F0E6]/18 to-[#287A76]/15',
    },
    {
      id: 'speed',
      eyebrow: isAr ? 'سرعة التسليم' : 'Turnaround',
      value: '2–4',
      unit: isAr ? 'أيام عمل' : 'Business Days',
      desc: isAr ? 'حساب فوري وتنفيذ متقن' : 'Instant JOD pricing & launch',
      icon: Zap,
      href: '#calculator',
      accent: 'from-[#287A76]/35 to-[#182321]/30',
    },
  ];

  const scrollToHref = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative overflow-x-clip bg-petrol-cinema">
      {/* Slow Moving Ambient Teal, Mint & Cream Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute -top-24 left-1/2 -translate-x-1/2 w-[min(96vw,840px)] h-[380px] sm:h-[460px] rounded-full pointer-events-none blur-[95px] sm:blur-[110px]"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(168, 207, 192, 0.24), rgba(40, 122, 118, 0.34) 45%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse absolute top-[40%] -start-28 w-[340px] sm:w-[420px] h-[340px] sm:h-[420px] rounded-full pointer-events-none blur-[95px] sm:blur-[105px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 240, 230, 0.14), rgba(40, 122, 118, 0.22) 55%, transparent 78%)',
        }}
      />

      {/* =====================================================================
          1. CINEMATIC VOLUMETRIC HERO STAGE (DEEP PETROL + RICH TEAL GLOW)
          ===================================================================== */}
      <section className="relative pt-6 pb-8 sm:pt-12 sm:pb-14 lg:pt-16 lg:pb-16 flex flex-col justify-center overflow-hidden">
        {/* Volumetric Rich Teal / Soft Mint / Warm Cream Orb & Particle Field */}
        <HeroOrbCanvas className="absolute inset-0 w-full h-full pointer-events-none z-0" />

        {/* Subtle Architectural Grid Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 spatial-grid-overlay opacity-50 pointer-events-none z-0"
          style={{
            maskImage: 'radial-gradient(ellipse 75% 65% at 50% 40%, #000 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 65% at 50% 40%, #000 35%, transparent 100%)',
          }}
        />

        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10 w-full">
          {/* Editorial Eyebrow + Clean Studio Coordinates */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1 text-[11px] sm:text-xs font-bold text-[#F5F0E6]/75 mb-3.5 sm:mb-5 text-center"
          >
            <span className="text-[#A8CFC0] font-extrabold tracking-wide">
              STUDIO ADAM
            </span>
            <span aria-hidden="true" className="text-[#F5F0E6]/30">·</span>
            <span>{isAr ? 'عمّان، الأردن' : 'Amman, Jordan'}</span>
            <span aria-hidden="true" className="text-[#F5F0E6]/30">·</span>
            <span className="tabular-nums">
              {isAr ? 'تسعير فوري بالدينار' : 'Instant Pricing in JOD'}
            </span>
          </motion.div>

          {/* Proportional Cinematic Headline */}
          <div className="max-w-3xl mx-auto text-center">
            <h1
              className={`text-[clamp(1.75rem,4.7vw,4.35rem)] font-black tracking-tight text-[#FCFAF6] text-balance mb-3.5 sm:mb-5 ${
                isAr ? 'leading-[1.28] sm:leading-[1.16]' : 'leading-[1.14] sm:leading-[1.08]'
              }`}
            >
              <TextMaskReveal delay={0.05}>
                {isAr ? (
                  <>
                    هويتك البصرية تبدأ{' '}
                    <span className="text-gradient-mint">من هنا</span>
                  </>
                ) : (
                  <>
                    Your Visual Identity Starts{' '}
                    <span className="text-gradient-mint">Here</span>
                  </>
                )}
              </TextMaskReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-[13px] sm:text-base md:text-lg text-[#F5F0E6]/85 font-medium leading-[1.7] max-w-xl mx-auto mb-5 sm:mb-8"
            >
              {isAr
                ? 'شعارات، هوية بصرية، بوستات وريلز، ومواقع إلكترونية — تصميم سينمائي يحوّل فكرتك إلى علامة يشاركها الناس.'
                : 'Logos, brand identity, social posts & reels, and bespoke websites — design that transforms your idea into an unmistakable brand.'}
            </motion.p>

            {/* Proportional Two-Action CTA Group (Always Side-by-Side & Balanced on Mobile) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 max-w-sm sm:max-w-none mx-auto mb-7 sm:mb-12"
            >
              <MagneticButton
                type="button"
                onClick={() => scrollToHref('#pricing')}
                className="w-full sm:w-auto px-3.5 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black shadow-[0_0_26px_rgba(168,207,192,0.28)] hover:shadow-[0_0_40px_rgba(168,207,192,0.5)] active:scale-95 cursor-pointer inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0"
              >
                <span>{isAr ? 'اكتشف الباقات' : 'Explore Packages'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#124E52] shrink-0" />
              </MagneticButton>

              <a
                href="#calculator"
                className="w-full sm:w-auto px-3.5 sm:px-7 py-3 sm:py-3.5 rounded-full liquid-glass-pill hover:border-[#A8CFC0]/55 text-[#FCFAF6] text-xs sm:text-sm font-extrabold transition-all active:scale-95 inline-flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0"
              >
                <Calculator className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A8CFC0] shrink-0" />
                <span>{isAr ? 'احسب باقتك' : 'Calculate Custom'}</span>
              </a>
            </motion.div>
          </div>

          {/* Compact 2-Col Mobile Grid / 5-Col Desktop 3D Spatial Arc */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-6xl mx-auto"
          >
            {/* Subtle luminous horizon glow under the spatial deck on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-24 rounded-full bg-gradient-to-r from-[#124E52]/35 via-[#A8CFC0]/30 to-[#287A76]/35 blur-3xl pointer-events-none"
            />

            <div
              className="grid grid-cols-2 lg:grid-cols-5 gap-2.5 sm:gap-3.5 lg:gap-4 items-stretch"
              style={{ perspective: isDesktop ? '1300px' : undefined }}
            >
              {spatialDeck.map((card, idx) => {
                const Icon = card.icon;
                const offsetFromCenter = idx - 2;
                const isSelected = activeCardIndex === idx;
                const rotateDeg = offsetFromCenter * -6.5;
                const translateY = Math.abs(offsetFromCenter) * 10;

                return (
                  <button
                    key={card.id}
                    type="button"
                    onMouseEnter={() => setActiveCardIndex(idx)}
                    onClick={() => {
                      setActiveCardIndex(idx);
                      scrollToHref(card.href);
                    }}
                    style={
                      isDesktop
                        ? {
                            transform: `rotateY(${isSelected ? 0 : rotateDeg}deg) translateY(${
                              isSelected ? -8 : translateY
                            }px) scale(${isSelected ? 1.03 : 0.98})`,
                          }
                        : undefined
                    }
                    className={`group w-full items-stretch text-start rounded-2xl p-3.5 sm:p-4 lg:p-5 transition-all duration-300 cursor-pointer relative overflow-hidden flex flex-col justify-between gap-2.5 ${
                      card.featured
                        ? 'col-span-2 lg:col-span-1 order-first lg:order-none'
                        : ''
                    } ${
                      card.featured || isSelected
                        ? 'liquid-glass-elevated liquid-glass-shimmer'
                        : 'liquid-glass hover:border-[#A8CFC0]/45'
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-br ${card.accent} opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none`}
                    />

                    {/* Top Row: Eyebrow + Icon */}
                    <div className="relative z-10 w-full flex items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-xs font-bold text-[#F5F0E6]/85 truncate">
                        {card.eyebrow}
                      </span>
                      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#FCFAF6]/[0.09] border border-[#F5F0E6]/20 flex items-center justify-center shrink-0">
                        <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A8CFC0]" />
                      </span>
                    </div>

                    {/* Bottom Row: Explicitly w-full text-start to fix RTL button centering */}
                    <div className="relative z-10 w-full text-start">
                      <div className="flex items-baseline justify-start gap-1.5 mb-0.5">
                        <span className="text-xl sm:text-2xl lg:text-3xl font-black text-[#FCFAF6] tabular-nums tracking-tight">
                          {card.value}
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-bold text-[#A8CFC0] truncate">
                          {card.unit}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#F5F0E6]/75 font-medium leading-snug">
                        {card.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quiet Proof Summary Line Beneath Spatial Deck */}
            <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1.5 text-[11px] sm:text-xs font-bold text-[#F5F0E6]/70 text-center">
              <span className="tabular-nums">
                {isAr ? `${totalPortfolioCount} عملاً حقيقياً موثقاً` : `${totalPortfolioCount} Verified Studio Works`}
              </span>
              <span aria-hidden="true" className="text-[#F5F0E6]/25">·</span>
              <span>{isAr ? 'تسليم خلال 2–4 أيام' : '2–4 Day Delivery'}</span>
              <span aria-hidden="true" className="text-[#F5F0E6]/25">·</span>
              <span dir="ltr" className="font-mono text-[#A8CFC0]">{STUDIO_CONFIG.instagramHandle}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================================================
          2. FLAGSHIP LAUNCH OFFER ('باقة انطلاقة') — LUMINOUS LIQUID GLASS
          ===================================================================== */}
      <section id="pricing" className="pt-4 pb-12 sm:py-16 lg:py-20 relative">
        {/* Background volumetric radial beam behind the flagship card */}
        <div
          aria-hidden="true"
          className="animate-orb-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,780px)] h-[340px] rounded-full bg-gradient-to-r from-[#124E52]/40 via-[#287A76]/35 to-[#A8CFC0]/25 blur-[95px] pointer-events-none"
        />

        <div className="max-w-5xl mx-auto px-3.5 sm:px-6 relative z-10">
          <LiquidGlassCard
            variant="elevated"
            shimmer
            tilt
            tiltMax={3}
            className="rounded-3xl sm:rounded-[32px] p-5 sm:p-9 lg:p-11"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Offer Description & Feature Checklist */}
              <div className="lg:col-span-7 text-start">
                <div className="text-[11px] sm:text-xs font-extrabold tracking-wide text-[#A8CFC0] mb-2 flex flex-wrap items-center gap-2">
                  <span>{isAr ? 'عرض الافتتاح الخاص' : 'Opening Launch Offer'}</span>
                  <span aria-hidden="true" className="text-[#F5F0E6]/30">·</span>
                  <span className="text-[#F5F0E6]/85 tabular-nums">
                    {isAr ? 'لأول 5 عملاء' : 'First 5 Clients'}
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#FCFAF6] tracking-tight mb-2.5 text-balance">
                  {isAr ? 'باقة انطلاقة' : 'Launch Package'}
                </h2>

                <p className="text-xs sm:text-sm md:text-base text-[#F5F0E6]/85 font-medium mb-5 leading-relaxed">
                  {isAr
                    ? 'كل اللي يحتاجه محلك عشان يبدأ على السوشيال ميديا بقوة واحترافية فورية.'
                    : 'Everything your business needs to launch with authority on social media from day one.'}
                </p>

                <ul className="space-y-2.5 sm:space-y-3 pt-4 border-t border-[#F5F0E6]/15">
                  <li className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#FCFAF6]">
                    <span className="w-5 h-5 rounded-full bg-[#A8CFC0]/18 border border-[#A8CFC0]/45 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#A8CFC0]" strokeWidth={3} />
                    </span>
                    <span>
                      {isAr
                        ? 'لوجو احترافي مع هوية لونية متكاملة'
                        : 'Professional Logo & Complete Color System'}
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#FCFAF6]">
                    <span className="w-5 h-5 rounded-full bg-[#A8CFC0]/18 border border-[#A8CFC0]/45 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#A8CFC0]" strokeWidth={3} />
                    </span>
                    <span>
                      {isAr
                        ? '10 بوستات إعلانية جاهزة للنشر'
                        : '10 Ready-to-Publish Promotional Posts'}
                    </span>
                  </li>

                  <li className="flex items-start gap-2.5 text-xs sm:text-sm font-bold text-[#FCFAF6]">
                    <span className="w-5 h-5 rounded-full bg-[#A8CFC0]/18 border border-[#A8CFC0]/45 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 text-[#A8CFC0]" strokeWidth={3} />
                    </span>
                    <span>
                      {isAr
                        ? 'صنع موقع إلكتروني احترافي (مشمول مجاناً في العرض)'
                        : 'Custom Pro Website (Included Free in Launch Offer)'}
                    </span>
                  </li>
                </ul>
              </div>

              {/* Price & Direct Magnetic Booking Box */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl sm:rounded-3xl bg-[#182321]/78 border border-[#A8CFC0]/25 p-5 sm:p-6 text-center shadow-[inset_0_1px_0_rgba(252,250,246,0.14)]">
                  <div className="text-[11px] sm:text-xs font-bold text-[#A8CFC0] mb-1.5">
                    {isAr ? 'الاستثمار الكامل للباقة' : 'Complete Launch Investment'}
                  </div>

                  <div className="flex items-baseline justify-center gap-2 mb-1">
                    <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#FCFAF6] tabular-nums tracking-tight">
                      25
                    </span>
                    <span className="text-lg sm:text-xl font-extrabold text-[#A8CFC0]">
                      {isAr ? 'دينار' : 'JOD'}
                    </span>
                  </div>

                  <p className="text-[11px] sm:text-xs font-bold text-[#F5F0E6]/70 mb-4 sm:mb-5">
                    {isAr
                      ? 'سعر خاص لأول 5 عملاء — الكمية محدودة'
                      : 'Special rate for the first 5 clients — Limited availability'}
                  </p>

                  <MagneticButton
                    type="button"
                    onClick={() =>
                      onOpenInquiry(
                        isAr ? 'باقة انطلاقة (عرض الافتتاح)' : 'Launch Package (Opening Deal)'
                      )
                    }
                    className="w-full py-3 sm:py-3.5 px-5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black transition-all shadow-[0_0_24px_rgba(168,207,192,0.28)] hover:shadow-[0_0_36px_rgba(168,207,192,0.48)] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#124E52]" />
                    <span>{isAr ? 'راسلنا دايركت واحجز مكانك' : 'Reserve Your Spot Now'}</span>
                  </MagneticButton>

                  <div className="mt-3.5 text-[11px] sm:text-xs text-[#F5F0E6]/70 font-mono font-bold tracking-wide">
                    <span dir="ltr">078 513 1386</span> · {STUDIO_CONFIG.instagramHandle}
                  </div>
                </div>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </section>
    </div>
  );
};
