import React from 'react';
import { MessageCircle, Instagram, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/brandingData';
import { LiquidGlassCard } from './motion/SpatialPrimitives';

interface CtaSectionProps {
  lang: Language;
}

export const CtaSection: React.FC<CtaSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section id="contact" className="py-10 sm:py-20 relative bg-petrol-cinema overflow-hidden">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 relative">
        <div
          aria-hidden="true"
          className="animate-orb-slow absolute inset-x-10 top-1/2 -translate-y-1/2 h-56 rounded-full bg-gradient-to-r from-[#124E52]/45 via-[#A8CFC0]/28 to-[#287A76]/45 blur-[90px] pointer-events-none"
        />

        <LiquidGlassCard
          variant="elevated"
          shimmer
          tilt
          tiltMax={2.5}
          className="rounded-3xl sm:rounded-[36px] px-5 py-8 sm:px-12 sm:py-14 text-center"
        >
          <div className="relative z-10 max-w-xl mx-auto">
            <div className="text-[11px] sm:text-xs font-extrabold text-[#A8CFC0] mb-2 tracking-wide">
              {isAr ? 'ابدأ مشروعك اليوم' : 'Launch With Studio Adam'}
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#FCFAF6] mb-3 tracking-tight leading-[1.24] sm:leading-tight text-balance">
              {isAr ? (
                <>
                  جاهز <span className="text-gradient-mint">تبني هويتك؟</span>
                </>
              ) : (
                <>
                  Ready to <span className="text-gradient-mint">Build Your Brand?</span>
                </>
              )}
            </h2>

            <p className="text-xs sm:text-sm md:text-base text-[#F5F0E6]/85 font-medium mb-6 leading-relaxed">
              {isAr
                ? 'راسلنا الآن على واتساب أو تابعنا على إنستغرام — نرد عليك ونبدأ بفكرتك فوراً.'
                : 'Message us directly on WhatsApp or follow us on Instagram — we reply promptly to bring your vision to life.'}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-3.5">
              <a
                href={STUDIO_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 sm:py-3.5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black shadow-[0_0_24px_rgba(168,207,192,0.3)] hover:shadow-[0_0_36px_rgba(168,207,192,0.5)] transition-all active:scale-95 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#124E52]" />
                <span>{isAr ? 'تواصل معنا على واتساب' : 'Chat on WhatsApp'}</span>
                <ArrowUpRight className="w-4 h-4 text-[#124E52]" />
              </a>

              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 sm:py-3.5 rounded-full liquid-glass-pill hover:border-[#A8CFC0]/55 text-[#FCFAF6] text-xs sm:text-sm font-extrabold transition-all active:scale-95 inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
              >
                <Instagram className="w-4 h-4 text-[#A8CFC0]" />
                <span dir="ltr">{STUDIO_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};
