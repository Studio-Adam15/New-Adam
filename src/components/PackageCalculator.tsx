import React, { useState } from 'react';
import {
  Calculator,
  MessageCircle,
  Check,
  Sparkles,
} from 'lucide-react';
import { Language } from '../types';
import { AnimatedNumber } from './motion/AnimatedNumber';
import { LiquidGlassCard, MagneticButton } from './motion/SpatialPrimitives';

interface PackageCalculatorProps {
  lang: Language;
  onOpenInquiry: (customDetails: string) => void;
}

export const PackageCalculator: React.FC<PackageCalculatorProps> = ({
  lang,
  onOpenInquiry,
}) => {
  const isAr = lang === 'ar';

  const [logoOption, setLogoOption] = useState<'none' | 'logo' | 'full'>('none');
  const [postsCount, setPostsCount] = useState<number>(10);
  const [videosCount, setVideosCount] = useState<number>(2);
  const [includeWebsite, setIncludeWebsite] = useState<boolean>(true);

  const logoPrices = {
    none: 0,
    logo: 10,
    full: 20,
  };

  const postUnitPrice = 1;
  const videoUnitPrice = 3;
  const websitePrice = 25;

  const logoCost = logoPrices[logoOption];
  const postsCost = postsCount * postUnitPrice;
  const videosCost = videosCount * videoUnitPrice;
  const websiteCost = includeWebsite ? websitePrice : 0;

  const hasOpeningBundleDiscount = logoOption !== 'none' && postsCount >= 10 && includeWebsite;
  const rawTotal = logoCost + postsCost + videosCost + websiteCost;
  const discountAmount = hasOpeningBundleDiscount ? 20 : 0;
  const totalCost = Math.max(25, rawTotal - discountAmount);

  const handleInquireCustom = () => {
    const logoName =
      logoOption === 'full'
        ? isAr
          ? 'هوية بصرية شاملة (+20 د.أ)'
          : 'Full Brand Identity (+20 JOD)'
        : logoOption === 'logo'
        ? isAr
          ? 'لوجو احترافي + ألوان (+10 د.أ)'
          : 'Pro Logo + Colors (+10 JOD)'
        : isAr
        ? 'لدي شعار جاهز (0 د.أ)'
        : 'I Have a Logo (0 JOD)';

    const summary = isAr
      ? `باقة مخصصة بحاسبة ستوديو آدم:
• الشعار: ${logoName}
• عدد البوستات: ${postsCount} بوست (${postsCost} د.أ)
• عدد الفيديوهات: ${videosCount} ريلز (${videosCost} د.أ)
• موقع إلكتروني: ${includeWebsite ? 'نعم (25 د.أ)' : 'لا'}
${discountAmount > 0 ? `• خصم باقة الافتتاح: -${discountAmount} د.أ\n` : ''}• التكلفة الإجمالية التقديرية: ${totalCost} دينار أردني`
      : `Custom Package from Studio Adam Calculator:
• Logo: ${logoName}
• Posts: ${postsCount} posts (${postsCost} JOD)
• Videos: ${videosCount} reels (${videosCost} JOD)
• Website: ${includeWebsite ? 'Yes (25 JOD)' : 'No'}
${discountAmount > 0 ? `• Opening Bundle Discount: -${discountAmount} JOD\n` : ''}• Estimated Total Cost: ${totalCost} JOD`;

    onOpenInquiry(summary);
  };

  return (
    <section id="calculator" className="py-12 sm:py-20 lg:py-24 relative bg-charcoal-cinema overflow-hidden">
      {/* Moving Ambient Teal & Mint Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,860px)] h-[420px] rounded-full bg-gradient-to-tr from-[#124E52]/40 via-[#287A76]/28 to-[#A8CFC0]/15 blur-[110px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="text-[11px] sm:text-sm font-extrabold text-[#A8CFC0] mb-2 tracking-wide">
            {isAr ? 'حاسبة فورية بالدينار الأردني' : 'Instant Interactive Calculator in JOD'}
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#FCFAF6] mb-2.5 tracking-tight leading-[1.24] sm:leading-tight text-balance">
            {isAr ? (
              <>
                ابنِ باقتك <span className="text-gradient-mint">المخصصة بنفسك</span>
              </>
            ) : (
              <>
                Configure Your <span className="text-gradient-mint">Custom Package</span>
              </>
            )}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#F5F0E6]/75 font-medium">
            {isAr
              ? 'اختر ما تحتاجه وشاهد التسعير الفوري يتحدث أمامك لحظة بلحظة.'
              : 'Select your deliverables and see real-time pricing in Jordanian Dinar.'}
          </p>
        </div>

        {/* 12-Col Spatial Configurator Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* Left/Start: 4 Configuration Controls */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            {/* Step 1: Logo & Brand Identity */}
            <LiquidGlassCard className="rounded-2xl sm:rounded-3xl p-4 sm:p-6">
              <div className="flex items-start justify-between gap-2.5 mb-4">
                <div className="flex items-start gap-2.5 sm:gap-3.5 text-start min-w-0">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#287A76]/30 border border-[#A8CFC0]/35 text-[#A8CFC0] font-mono font-black text-xs sm:text-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    01
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-black text-[#FCFAF6] leading-snug">
                      {isAr ? 'الشعار والهوية البصرية' : 'Logo & Brand Identity'}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#F5F0E6]/70 font-medium mt-0.5">
                      {isAr
                        ? 'أساس علامتك — اختر مستوى الهوية الذي تحتاجه'
                        : 'The foundation — select your brand identity tier'}
                    </p>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <b className="text-base sm:text-xl font-black text-[#A8CFC0] block tabular-nums leading-tight whitespace-nowrap">
                    +{logoCost} {isAr ? 'د.أ' : 'JOD'}
                  </b>
                  <span className="text-[10px] sm:text-[11px] font-bold text-[#F5F0E6]/65">
                    {isAr ? 'ثابت' : 'fixed'}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  {
                    key: 'none' as const,
                    title: isAr ? 'لدي شعار جاهز' : 'I Have a Logo',
                    sub: isAr ? 'بدون تصميم شعار' : 'No logo design',
                    price: isAr ? '0 د.أ' : '0 JOD',
                  },
                  {
                    key: 'logo' as const,
                    title: isAr ? 'لوجو احترافي + ألوان' : 'Pro Logo + Palette',
                    sub: isAr ? 'شعار أصلي معتمد' : 'Original approved logo',
                    price: isAr ? '+10 د.أ' : '+10 JOD',
                  },
                  {
                    key: 'full' as const,
                    title: isAr ? 'هوية بصرية شاملة' : 'Full Identity Guide',
                    sub: isAr ? 'دليل خطوط ومقاسات' : 'Typography & guide',
                    price: isAr ? '+20 د.أ' : '+20 JOD',
                  },
                ].map((opt) => {
                  const active = logoOption === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setLogoOption(opt.key)}
                      className={`w-full p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border text-start transition-all cursor-pointer flex sm:flex-col items-center sm:items-start justify-between gap-2 ${
                        active
                          ? 'border-[#A8CFC0] bg-[#124E52]/65 text-[#FCFAF6] shadow-[0_0_24px_rgba(168,207,192,0.2)]'
                          : 'border-[#F5F0E6]/12 bg-[#182321]/65 text-[#F5F0E6]/85 hover:border-[#A8CFC0]/40 hover:bg-[#124E52]/30'
                      }`}
                    >
                      <div className="text-start">
                        <div className="font-extrabold text-xs sm:text-sm">{opt.title}</div>
                        <div className="text-[11px] sm:text-xs font-medium text-[#F5F0E6]/65 mt-0.5">{opt.sub}</div>
                      </div>
                      <div className="font-mono font-black text-xs sm:text-sm text-[#A8CFC0] sm:mt-2 tabular-nums shrink-0">
                        {opt.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </LiquidGlassCard>

            {/* Step 2: Ad Posts */}
            <LiquidGlassCard className="rounded-2xl sm:rounded-3xl p-4 sm:p-6">
              <div className="flex items-start justify-between gap-2.5 mb-4">
                <div className="flex items-start gap-2.5 sm:gap-3.5 text-start min-w-0">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#287A76]/30 border border-[#A8CFC0]/35 text-[#A8CFC0] font-mono font-black text-xs sm:text-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    02
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-black text-[#FCFAF6] leading-snug">
                      {isAr ? 'عدد البوستات الإعلانية' : 'Number of Ad Posts'}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#F5F0E6]/70 font-medium mt-0.5">
                      {isAr
                        ? 'تصاميم توقف التمرير (1 د.أ / بوست)'
                        : 'Scroll-stopping graphics (1 JOD / post)'}
                    </p>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <b className="text-base sm:text-xl font-black text-[#FCFAF6] block tabular-nums leading-tight whitespace-nowrap">
                    <AnimatedNumber value={postsCount} /> {isAr ? 'بوست' : 'Posts'}
                  </b>
                  <span className="text-[11px] sm:text-xs font-mono font-bold text-[#A8CFC0] tabular-nums">
                    (<AnimatedNumber value={postsCost} /> {isAr ? 'د.أ' : 'JOD'})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 my-2.5">
                <button
                  type="button"
                  onClick={() => setPostsCount((prev) => Math.max(0, prev - 1))}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FCFAF6]/[0.07] hover:bg-[#287A76]/45 border border-[#F5F0E6]/15 text-[#FCFAF6] font-black text-lg sm:text-xl flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
                  aria-label="Decrease posts"
                >
                  −
                </button>

                <input
                  type="range"
                  min="0"
                  max="25"
                  step="1"
                  value={postsCount}
                  onChange={(e) => setPostsCount(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to ${isAr ? 'left' : 'right'}, #A8CFC0 ${
                      (postsCount / 25) * 100
                    }%, rgba(168, 207, 192, 0.2) ${(postsCount / 25) * 100}%)`,
                  }}
                  className="flex-1 min-w-0 cursor-pointer h-2 rounded-full"
                />

                <button
                  type="button"
                  onClick={() => setPostsCount((prev) => Math.min(25, prev + 1))}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FCFAF6]/[0.07] hover:bg-[#287A76]/45 border border-[#F5F0E6]/15 text-[#FCFAF6] font-black text-lg sm:text-xl flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
                  aria-label="Increase posts"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-2 mt-4 pt-3.5 border-t border-[#F5F0E6]/12 flex-wrap text-xs font-bold">
                <span className="text-[#F5F0E6]/65">{isAr ? 'خيارات سريعة:' : 'Presets:'}</span>
                {[5, 10, 15, 20].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setPostsCount(preset)}
                    className={`px-3 py-1.5 rounded-xl font-black transition-all cursor-pointer ${
                      postsCount === preset
                        ? 'bg-[#A8CFC0] text-[#182321] shadow-[0_0_18px_rgba(168,207,192,0.4)]'
                        : 'bg-[#FCFAF6]/[0.07] text-[#F5F0E6]/85 hover:bg-[#287A76]/35'
                    }`}
                  >
                    <span dir="ltr" className="tabular-nums">{preset}</span> {isAr ? 'بوست' : 'posts'}
                  </button>
                ))}
              </div>
            </LiquidGlassCard>

            {/* Step 3: Videos & Reels */}
            <LiquidGlassCard className="rounded-2xl sm:rounded-3xl p-4 sm:p-6">
              <div className="flex items-start justify-between gap-2.5 mb-4">
                <div className="flex items-start gap-2.5 sm:gap-3.5 text-start min-w-0">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#287A76]/30 border border-[#A8CFC0]/35 text-[#A8CFC0] font-mono font-black text-xs sm:text-sm flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                    03
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-black text-[#FCFAF6] leading-snug">
                      {isAr ? 'عدد فيديوهات الريلز والموشن' : 'Number of Reels & Motion'}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#F5F0E6]/70 font-medium mt-0.5">
                      {isAr
                        ? 'فيديوهات قصيرة جذابة (3 د.أ / فيديو)'
                        : 'Engaging short-form reels (3 JOD / reel)'}
                    </p>
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <b className="text-base sm:text-xl font-black text-[#FCFAF6] block tabular-nums leading-tight whitespace-nowrap">
                    <AnimatedNumber value={videosCount} /> {isAr ? 'ريلز' : 'Reels'}
                  </b>
                  <span className="text-[11px] sm:text-xs font-mono font-bold text-[#A8CFC0] tabular-nums">
                    (<AnimatedNumber value={videosCost} /> {isAr ? 'د.أ' : 'JOD'})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-4 my-2.5">
                <button
                  type="button"
                  onClick={() => setVideosCount((prev) => Math.max(0, prev - 1))}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FCFAF6]/[0.07] hover:bg-[#287A76]/45 border border-[#F5F0E6]/15 text-[#FCFAF6] font-black text-lg sm:text-xl flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
                  aria-label="Decrease reels"
                >
                  −
                </button>

                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={videosCount}
                  onChange={(e) => setVideosCount(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to ${isAr ? 'left' : 'right'}, #A8CFC0 ${
                      (videosCount / 8) * 100
                    }%, rgba(168, 207, 192, 0.2) ${(videosCount / 8) * 100}%)`,
                  }}
                  className="flex-1 min-w-0 cursor-pointer h-2 rounded-full"
                />

                <button
                  type="button"
                  onClick={() => setVideosCount((prev) => Math.min(8, prev + 1))}
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#FCFAF6]/[0.07] hover:bg-[#287A76]/45 border border-[#F5F0E6]/15 text-[#FCFAF6] font-black text-lg sm:text-xl flex items-center justify-center transition-all cursor-pointer shrink-0 active:scale-95"
                  aria-label="Increase reels"
                >
                  +
                </button>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 mt-3.5 pt-3 border-t border-[#F5F0E6]/12 flex-wrap text-[11px] sm:text-xs font-bold">
                <span className="text-[#F5F0E6]/65">{isAr ? 'خيارات سريعة:' : 'Presets:'}</span>
                {[0, 2, 4, 6].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setVideosCount(preset)}
                    className={`px-2.5 sm:px-3 py-1.5 rounded-xl font-black transition-all cursor-pointer ${
                      videosCount === preset
                        ? 'bg-[#A8CFC0] text-[#182321] shadow-[0_0_18px_rgba(168,207,192,0.4)]'
                        : 'bg-[#FCFAF6]/[0.07] text-[#F5F0E6]/85 hover:bg-[#287A76]/35'
                    }`}
                  >
                    <span dir="ltr" className="tabular-nums">{preset}</span> {isAr ? 'فيديو' : 'reels'}
                  </button>
                ))}
              </div>
            </LiquidGlassCard>

            {/* Step 4: Pro Website Toggle */}
            <LiquidGlassCard className="rounded-2xl sm:rounded-3xl p-4 sm:p-6">
              <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-start gap-2.5 sm:gap-3.5 text-start min-w-0">
                  <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#287A76]/30 border border-[#A8CFC0]/35 text-[#A8CFC0] font-mono font-black text-xs sm:text-sm flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    04
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-lg font-black text-[#FCFAF6] leading-snug">
                      {isAr ? 'صنع موقع إلكتروني احترافي' : 'Professional Custom Website'}
                    </h3>
                    <p className="text-[11px] sm:text-sm text-[#F5F0E6]/70 font-medium mt-1 max-w-lg">
                      {isAr
                        ? 'موقع تعريفي سريع متوافق مع الهواتف مع ربط فوري بأزرار واتساب وإنستغرام (قيمته 25 د.أ فقط)'
                        : 'Fast responsive landing page with instant WhatsApp & Instagram integration (Valued at only 25 JOD)'}
                    </p>
                    <span className="inline-block mt-1.5 text-[11px] sm:text-xs font-mono font-extrabold text-[#A8CFC0]">
                      {includeWebsite
                        ? isAr
                          ? 'مشمول · 25 د.أ'
                          : 'Included · 25 JOD'
                        : isAr
                        ? 'غير مشمول · 0 د.أ'
                        : 'Excluded · 0 JOD'}
                    </span>
                  </div>
                </div>

                {/* Liquid Glass Switch */}
                <button
                  type="button"
                  onClick={() => setIncludeWebsite(!includeWebsite)}
                  role="switch"
                  aria-checked={includeWebsite}
                  aria-label={isAr ? 'تضمين الموقع الإلكتروني' : 'Toggle website'}
                  className={`w-14 h-8 rounded-full p-1 transition-all cursor-pointer flex items-center shrink-0 border ${
                    includeWebsite
                      ? 'bg-[#287A76] border-[#A8CFC0]/80 justify-end shadow-[0_0_22px_rgba(168,207,192,0.42)]'
                      : 'bg-[#FCFAF6]/10 border-[#F5F0E6]/20 justify-start'
                  }`}
                >
                  <div className="w-6 h-6 rounded-full bg-[#FCFAF6] shadow-md" />
                </button>
              </div>
            </LiquidGlassCard>
          </div>

          {/* Right/End: Sticky Luminous Liquid Glass Summary Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <LiquidGlassCard
              variant="elevated"
              shimmer
              className="rounded-3xl sm:rounded-[32px] p-5 sm:p-7 text-start"
            >
              <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F5F0E6]/15">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#A8CFC0]/18 border border-[#A8CFC0]/40 flex items-center justify-center">
                    <Calculator className="w-4 h-4 text-[#A8CFC0]" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#FCFAF6]">
                      {isAr ? 'ملخص باقتك المخصصة' : 'Custom Package Summary'}
                    </h3>
                    <div className="text-[11px] font-bold text-[#A8CFC0]">
                      {isAr ? 'حساب فوري بالدينار الأردني' : 'Instant Estimate in JOD'}
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-mono font-bold text-[#F5F0E6]/60">
                  JOD
                </span>
              </div>

              {/* Itemized Breakdown */}
              <div className="space-y-3 text-xs sm:text-sm font-bold text-[#F5F0E6]/90">
                <div className="flex justify-between items-center py-1.5 border-b border-[#F5F0E6]/10">
                  <span>
                    {logoOption === 'full'
                      ? isAr
                        ? 'هوية بصرية شاملة'
                        : 'Full Brand Identity'
                      : logoOption === 'logo'
                      ? isAr
                        ? 'لوجو احترافي + ألوان'
                        : 'Pro Logo + Colors'
                      : isAr
                      ? 'لدي شعار جاهز'
                      : 'I Have a Logo'}
                  </span>
                  <span className="font-mono tabular-nums font-black text-[#FCFAF6]">
                    {logoCost} {isAr ? 'د.أ' : 'JOD'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#F5F0E6]/10">
                  <span>
                    <span dir="ltr" className="font-mono tabular-nums font-black text-[#A8CFC0]">
                      {postsCount}
                    </span>{' '}
                    {isAr ? 'بوستات إعلانية' : 'Ad Posts'}
                  </span>
                  <span className="font-mono tabular-nums font-black text-[#FCFAF6]">
                    {postsCost} {isAr ? 'د.أ' : 'JOD'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#F5F0E6]/10">
                  <span>
                    <span dir="ltr" className="font-mono tabular-nums font-black text-[#A8CFC0]">
                      {videosCount}
                    </span>{' '}
                    {isAr ? 'فيديوهات ريلز وموشن' : 'Reels Videos'}
                  </span>
                  <span className="font-mono tabular-nums font-black text-[#FCFAF6]">
                    {videosCost} {isAr ? 'د.أ' : 'JOD'}
                  </span>
                </div>

                <div className="flex justify-between items-center py-1.5 border-b border-[#F5F0E6]/10">
                  <span>{isAr ? 'صنع موقع إلكتروني احترافي' : 'Custom Website'}</span>
                  <span className="font-mono tabular-nums font-black text-[#FCFAF6]">
                    {websiteCost} {isAr ? 'د.أ' : 'JOD'}
                  </span>
                </div>

                {discountAmount > 0 ? (
                  <div className="flex justify-between items-center py-2.5 px-3.5 rounded-xl liquid-glass-notify text-[#A8CFC0] font-black">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isAr ? 'خصم باقة الافتتاح الخاصة' : 'Opening Bundle Discount'}</span>
                    </span>
                    <span className="font-mono tabular-nums">
                      -{discountAmount} {isAr ? 'د.أ' : 'JOD'}
                    </span>
                  </div>
                ) : (
                  <div className="py-2.5 px-3.5 rounded-xl bg-[#182321]/65 border border-[#A8CFC0]/25 text-[11px] font-bold text-[#F5F0E6]/75 flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#A8CFC0] shrink-0" />
                    <span>
                      {isAr
                        ? 'أضف شعاراً + 10 بوستات + موقع لتفعيل خصم الافتتاح (-20 د.أ)'
                        : 'Select a logo + 10+ posts + website to unlock the -20 JOD bundle discount'}
                    </span>
                  </div>
                )}
              </div>

              {/* Total Readout */}
              <div className="flex justify-between items-baseline pt-5 pb-3 mt-4 border-t border-[#F5F0E6]/18">
                <span className="text-base sm:text-lg font-black text-[#F5F0E6]/85">
                  {isAr ? 'الإجمالي التقريبي' : 'Estimated Total'}
                </span>
                <span className="text-4xl sm:text-5xl font-black text-[#FCFAF6] tabular-nums flex items-baseline gap-1.5">
                  <AnimatedNumber value={totalCost} />
                  <span className="text-lg sm:text-xl font-extrabold text-[#A8CFC0]">
                    {isAr ? 'د.أ' : 'JOD'}
                  </span>
                </span>
              </div>

              <MagneticButton
                type="button"
                onClick={handleInquireCustom}
                className="w-full mt-4 py-4 px-6 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-sm sm:text-base font-black transition-all shadow-[0_0_28px_rgba(168,207,192,0.3)] hover:shadow-[0_0_40px_rgba(168,207,192,0.5)] active:scale-98 cursor-pointer flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 text-[#124E52]" />
                <span>{isAr ? 'احجز باقتك عبر واتساب' : 'Reserve via WhatsApp'}</span>
              </MagneticButton>

              <p className="text-center text-[#F5F0E6]/65 text-[11px] font-medium mt-4">
                {isAr
                  ? 'الإجمالي تقديري — يُعتمد السعر النهائي عند مراجعة تفاصيل مشروعك.'
                  : 'Estimate only — final price confirmed upon reviewing your project brief.'}
              </p>
            </LiquidGlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
