import React from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { TESTIMONIALS_STORIES } from '../data/brandingData';
import { LiquidGlassCard } from './motion/SpatialPrimitives';

interface TestimonialsSectionProps {
  lang: Language;
  onOpenInquiry: (initialPackage?: string) => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  lang,
  onOpenInquiry,
}) => {
  const isAr = lang === 'ar';

  return (
    <section id="reviews" className="py-12 sm:py-20 lg:py-24 relative bg-cream-luxury text-[#182321] overflow-hidden border-b border-[#124E52]/10">
      {/* Subtle Ambient Teal & Mint Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow -top-24 -start-16 absolute w-[400px] sm:w-[480px] h-[400px] sm:h-[480px] rounded-full bg-[#A8CFC0]/30 blur-[100px] sm:blur-[115px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse -bottom-24 -end-16 absolute w-[360px] sm:w-[420px] h-[360px] sm:h-[420px] rounded-full bg-[#287A76]/14 blur-[95px] sm:blur-[110px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12 text-start">
          <div className="max-w-2xl">
            <div className="text-[11px] sm:text-sm font-extrabold text-[#287A76] mb-2 tracking-wide">
              {isAr ? 'قسم النجاح وثقة العملاء' : 'Client Success & Verified Outcomes'}
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#182321] tracking-tight leading-[1.24] sm:leading-tight text-balance">
              {isAr ? (
                <>
                  نتائج حقيقية <span className="text-gradient-teal">مع عملائنا</span>
                </>
              ) : (
                <>
                  Real Businesses <span className="text-gradient-teal">We Transformed</span>
                </>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenInquiry(isAr ? 'باقة انطلاقة (عرض الافتتاح)' : 'Launch Package (Opening Special)')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-[#124E52] hover:text-[#287A76] transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap shrink-0"
          >
            <span>{isAr ? 'ابدأ قصة نجاحك' : 'Start Your Project'}</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Liquid Glass Cream Testimonial Cards with Quantitative Outcomes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS_STORIES.map((story, index) => (
            <LiquidGlassCard
              key={story.id}
              variant={index === 0 ? 'elevated' : 'cream'}
              shimmer={index === 0}
              tilt
              tiltMax={3}
              className={`rounded-2xl sm:rounded-[28px] p-5 sm:p-6 flex flex-col justify-between text-start ${
                index === 0 ? 'card-hover-dark text-[#FCFAF6]' : 'card-hover-cream text-[#182321]'
              }`}
            >
              <div className="flex flex-col justify-between h-full">
                <div>
                  {/* Quantitative Outcome Header */}
                  <div
                    className={`flex items-baseline justify-between gap-3 pb-3 mb-3.5 border-b ${
                      index === 0 ? 'border-[#F5F0E6]/15' : 'border-[#124E52]/12'
                    }`}
                  >
                    <div>
                      <div
                        className={`text-xl sm:text-3xl font-black tabular-nums ${
                          index === 0 ? 'text-[#A8CFC0]' : 'text-[#124E52]'
                        }`}
                      >
                        {isAr ? story.metric : story.metricEn}
                      </div>
                      <div
                        className={`text-[11px] font-bold mt-0.5 leading-snug ${
                          index === 0 ? 'text-[#F5F0E6]/75' : 'text-[#287A76]'
                        }`}
                      >
                        {isAr ? story.metricLabel : story.metricLabelEn}
                      </div>
                    </div>
                    <div
                      className={`flex items-center gap-0.5 shrink-0 ${
                        index === 0 ? 'text-[#A8CFC0]' : 'text-[#287A76]'
                      }`}
                      aria-label={`${story.rating} out of 5 stars`}
                    >
                      {Array.from({ length: story.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed font-medium mb-4 sm:mb-5 ${
                      index === 0 ? 'text-[#F5F0E6]/90' : 'text-[#182321]/85'
                    }`}
                  >
                    «{isAr ? story.quote : story.quoteEn}»
                  </p>
                </div>

                <div
                  className={`pt-3 border-t ${
                    index === 0 ? 'border-[#F5F0E6]/15' : 'border-[#124E52]/12'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <b
                        className={`text-xs sm:text-sm font-black block leading-tight ${
                          index === 0 ? 'text-[#FCFAF6]' : 'text-[#182321]'
                        }`}
                      >
                        {isAr ? story.clientName : story.clientNameEn}
                      </b>
                      <small
                        className={`text-[11px] sm:text-xs font-medium block mt-0.5 ${
                          index === 0 ? 'text-[#F5F0E6]/70' : 'text-[#182321]/65'
                        }`}
                      >
                        {isAr ? story.businessType : story.businessTypeEn}
                      </small>
                    </div>
                  </div>
                  <div
                    className={`mt-2 text-[11px] font-bold ${
                      index === 0 ? 'text-[#A8CFC0]' : 'text-[#287A76]'
                    }`}
                  >
                    {isAr ? story.serviceDelivered : story.serviceDeliveredEn}
                  </div>
                </div>
              </div>
            </LiquidGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};
