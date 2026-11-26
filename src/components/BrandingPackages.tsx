import React from 'react';
import { Clock, Check, MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { PACKAGES_DATA } from '../data/brandingData';
import { LiquidGlassCard, MagneticButton } from './motion/SpatialPrimitives';

interface BrandingPackagesProps {
  lang: Language;
  onSelectPackage: (packageName: string) => void;
}

export const BrandingPackages: React.FC<BrandingPackagesProps> = ({
  lang,
  onSelectPackage,
}) => {
  const isAr = lang === 'ar';

  return (
    <section id="packages" className="py-12 sm:py-20 lg:py-24 relative overflow-hidden bg-petrol-cinema border-y border-[#A8CFC0]/12">
      {/* Sculpted Volumetric Rich Teal & Soft Mint Light Wave Behind Cards */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(96vw,1060px)] h-[460px] pointer-events-none"
      >
        <div
          className="absolute inset-0 rounded-full opacity-75 blur-[95px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 50% at 58% 45%, rgba(168, 207, 192, 0.34), rgba(40, 122, 118, 0.42) 48%, transparent 78%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <div className="text-[11px] sm:text-sm font-extrabold text-[#A8CFC0] mb-2 tracking-wide">
            {isAr ? 'الباقات المعتمدة · STUDIO ADAM' : 'Studio Packages · Transparent JOD'}
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#FCFAF6] mb-2.5 tracking-tight leading-[1.24] sm:leading-tight text-balance">
            {isAr ? (
              <>
                اختر الباقة اللي <span className="text-gradient-mint">تناسب مرحلتك</span>
              </>
            ) : (
              <>
                Choose the Package <span className="text-gradient-mint">for Your Stage</span>
              </>
            )}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-[#F5F0E6]/80 font-medium">
            {isAr
              ? 'أسعار واضحة بالدينار الأردني، بلا مصاريف مفاجئة.'
              : 'Clear pricing in Jordanian Dinar (JOD), zero hidden costs.'}
          </p>
        </div>

        {/* 3 Liquid Glass Pricing Tiers */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 items-stretch">
          {PACKAGES_DATA.map((pkg) => {
            const name = isAr ? pkg.name : pkg.nameEn;
            const subtitle = isAr ? pkg.subtitle : pkg.subtitleEn;
            const timeline = isAr ? pkg.timeline : pkg.timelineEn;
            const features = isAr ? pkg.features : pkg.featuresEn;
            const badgeLabel = isAr ? pkg.badge : pkg.badgeEn;
            const isFeatured = pkg.popular;

            return (
              <LiquidGlassCard
                key={pkg.id}
                variant={isFeatured ? 'elevated' : 'default'}
                shimmer={isFeatured}
                tilt
                tiltMax={4}
                className={`rounded-2xl sm:rounded-[30px] p-5 sm:p-7 flex flex-col justify-between text-start ${
                  isFeatured ? 'card-hover-dark lg:-translate-y-2' : 'card-hover'
                }`}
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    {/* Quiet Kicker Line (Zero-pill discipline) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-extrabold mb-2.5">
                      <span className={isFeatured ? 'text-[#A8CFC0]' : 'text-[#A8CFC0]/90'}>
                        {badgeLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[#F5F0E6]/75 font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#A8CFC0] shrink-0" />
                        <span>{timeline}</span>
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-2xl font-black text-[#FCFAF6] mb-1">
                      {name}
                    </h3>

                    {/* Prominent Tabular Price */}
                    <div className="my-3.5 pb-3.5 sm:my-4 sm:pb-4 border-b border-[#F5F0E6]/15">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl sm:text-5xl font-black text-[#FCFAF6] tabular-nums tracking-tight">
                          {pkg.priceJod}
                        </span>
                        <span className="text-base sm:text-lg font-extrabold text-[#A8CFC0]">
                          {isAr ? 'دينار' : 'JOD'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-[#F5F0E6]/80 mt-1.5 leading-relaxed">
                        {subtitle}
                      </p>
                    </div>

                    {/* Deliverables List */}
                    <ul className="space-y-2 sm:space-y-2.5 mb-5 sm:mb-7">
                      {features.map((feat, fIdx) => (
                        <li
                          key={fIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-[#F5F0E6]/90"
                        >
                          <span
                            className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                              isFeatured
                                ? 'bg-[#A8CFC0]/22 border border-[#A8CFC0]/55 text-[#A8CFC0]'
                                : 'bg-[#287A76]/35 border border-[#A8CFC0]/30 text-[#A8CFC0]'
                            }`}
                          >
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3" strokeWidth={3} />
                          </span>
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <MagneticButton
                    type="button"
                    onClick={() => onSelectPackage(name)}
                    className={`w-full py-3 sm:py-3.5 px-5 rounded-full text-xs sm:text-sm font-black transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      isFeatured
                        ? 'bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] shadow-[0_0_24px_rgba(168,207,192,0.3)] hover:shadow-[0_0_36px_rgba(168,207,192,0.5)]'
                        : 'bg-[#FCFAF6]/[0.1] hover:bg-[#F5F0E6] text-[#FCFAF6] hover:text-[#182321] border border-[#F5F0E6]/20'
                    }`}
                  >
                    <MessageCircle className={`w-4 h-4 ${isFeatured ? 'text-[#124E52]' : ''}`} />
                    <span>{isAr ? 'اختر هذه الباقة' : 'Select This Package'}</span>
                  </MagneticButton>
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
