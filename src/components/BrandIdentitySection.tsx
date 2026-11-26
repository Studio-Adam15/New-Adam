import React, { useState } from 'react';
import { Sparkles, Layers, Compass, Eye, Copy, Check } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/brandingData';
import { ScrollReveal } from './reactbits/ScrollReveal';
import { AnimatedList } from './reactbits/AnimatedList';
import { LiquidGlassCard } from './motion/SpatialPrimitives';

interface BrandIdentitySectionProps {
  lang: Language;
  onOpenInquiry: (initialPackage?: string) => void;
}

export const BrandIdentitySection: React.FC<BrandIdentitySectionProps> = ({
  lang,
}) => {
  const isAr = lang === 'ar';
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1600);
  };

  const colorPillars = [
    {
      name: 'Deep Petrol Teal',
      hex: '#124E52',
      swatchBg: '#124E52',
      roleAr: 'اللون الأساسي للهوية',
      roleEn: 'Primary Brand Signature',
      descAr:
        'يرمز إلى الاحترافية والعمق والثقة، ويمنح العلامة التجارية طابعاً معمارياً مهيباً بعيداً عن الألوان التقليدية المكررة.',
      descEn:
        'Symbolizes professionalism, depth, and trust, establishing an authoritative architectural visual signature.',
    },
    {
      name: 'Warm Ivory',
      hex: '#F5F0E6',
      swatchBg: '#F5F0E6',
      roleAr: 'اللون الأساسي للخلفيات',
      roleEn: 'Primary Canvas Tone',
      descAr:
        'اللون الأساسي للخلفيات والمساحات الفسيحة. يضيف الهدوء والأناقة، ويبرز الخطوط والتكوينات الهندسية بوضوح مريح للعين.',
      descEn:
        'Primary foundation for open negative space. Delivers quiet poise and frames typography with effortless legibility.',
    },
  ];

  const designPillars = [
    {
      num: '01',
      titleAr: 'البساطة الحديثة',
      titleEn: 'Modern Simplicity',
      descAr: 'تصاميم نقية تتخلص من الفوضى والتعقيد الزائد وتركّز على جوهر الفكرة وقوتها.',
      descEn: 'Pure designs cutting through visual noise to magnify the core idea.',
      icon: Sparkles,
    },
    {
      num: '02',
      titleAr: 'التوازن البصري',
      titleEn: 'Visual Balance',
      descAr: 'تناسق محكم بين الكتل والأوزان لراحة العين وثبات الصورة الذهنية لدى العملاء.',
      descEn: 'Harmonious weight distribution engineered for immediate recall.',
      icon: Layers,
    },
    {
      num: '03',
      titleAr: 'التكوينات الهندسية',
      titleEn: 'Geometric Precision',
      descAr: 'بناء بصري قائم على الهندسة الدقيقة والخطوط الصريحة والنسب المتناسقة.',
      descEn: 'Structured grids, calculated geometry, and authoritative typography.',
      icon: Compass,
    },
    {
      num: '04',
      titleAr: 'قوة المساحات الفارغة',
      titleEn: 'Negative Space Mastery',
      descAr: 'توظيف المساحة السلبية بذكاء لتتنفس العناصر ولإبراز الرسالة الأساسية.',
      descEn: 'Intelligent negative space giving every graphic component authority.',
      icon: Eye,
    },
  ];

  return (
    <section
      id="brand-identity"
      className="relative py-12 sm:py-20 lg:py-24 bg-charcoal-cinema text-[#FCFAF6] overflow-hidden border-b border-[#A8CFC0]/12"
    >
      {/* Slow Moving Petrol, Teal & Soft Mint Orbs */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute -top-36 start-1/4 w-[520px] sm:w-[620px] h-[520px] sm:h-[620px] rounded-full bg-[#287A76]/24 blur-[110px] sm:blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse absolute -bottom-36 end-1/4 w-[460px] sm:w-[540px] h-[460px] sm:h-[540px] rounded-full bg-[#A8CFC0]/14 blur-[110px] sm:blur-[120px] pointer-events-none"
      />

      {/* Liquid Glass Notification Toast on HEX Copy */}
      {copiedHex && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 sm:top-20 inset-x-0 mx-auto w-fit max-w-[calc(100vw-2rem)] z-[70] px-4 py-2 rounded-full liquid-glass-notify liquid-glass-shimmer text-[#FCFAF6] text-xs font-extrabold flex items-center gap-2 pointer-events-none"
        >
          <span className="w-3.5 h-3.5 rounded-full border border-[#FCFAF6]/50 shrink-0" style={{ backgroundColor: copiedHex }} />
          <span className="truncate">{isAr ? `تم نسخ كود اللون ${copiedHex}` : `Copied color ${copiedHex}`}</span>
          <Check className="w-3.5 h-3.5 text-[#A8CFC0] shrink-0" />
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Asymmetric Header Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 items-end mb-8 sm:mb-12">
          <div className="lg:col-span-7 text-start">
            <div className="text-[11px] sm:text-xs font-extrabold text-[#A8CFC0] tracking-wide mb-2">
              {isAr ? 'الهوية البصرية واللونية · فلسفة الاستوديو' : 'Visual & Color Identity · Studio System'}
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#FCFAF6] tracking-tight leading-[1.24] sm:leading-[1.15] text-balance">
              {isAr ? (
                <>
                  فلسفة التصميم{' '}
                  <span className="text-gradient-mint">المعماري النقي</span>
                </>
              ) : (
                <>
                  Pure Architectural{' '}
                  <span className="text-gradient-mint">Design Philosophy</span>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-5 text-start">
            <p className="text-xs sm:text-sm md:text-base text-[#F5F0E6]/80 font-medium leading-relaxed">
              {isAr
                ? 'تعتمد هوية ستوديو آدم المعمارية على التباين المدروس بين البيترول تيل الداكن (#124E52) والأوف وايت العاجي (#F5F0E6) لبناء حضور فخم يثبت في الذاكرة.'
                : 'Studio Adam’s architectural signature pairs Deep Petrol Teal (#124E52) with Warm Ivory (#F5F0E6), engineering timeless clarity across every client touchpoint.'}
            </p>
          </div>
        </div>

        {/* Interactive Liquid Glass Color Specimens */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-10 sm:mb-14">
          {colorPillars.map((color) => {
            const isCopied = copiedHex === color.hex;
            return (
              <LiquidGlassCard
                key={color.hex}
                variant="elevated"
                shimmer
                tilt
                tiltMax={4}
                className="rounded-2xl sm:rounded-3xl p-4 sm:p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl shadow-lg border border-[#FCFAF6]/25 shrink-0"
                      style={{ backgroundColor: color.swatchBg }}
                    />
                    <div className="text-start min-w-0">
                      <div className="text-[11px] sm:text-xs font-bold text-[#A8CFC0] truncate">
                        {isAr ? color.roleAr : color.roleEn}
                      </div>
                      <h3 className="text-base sm:text-xl lg:text-2xl font-black text-[#FCFAF6] truncate">
                        {color.name}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopyHex(color.hex)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F5F0E6]/10 hover:bg-[#F5F0E6] text-[#FCFAF6] hover:text-[#182321] border border-[#F5F0E6]/20 text-[11px] sm:text-xs font-mono font-bold transition-colors cursor-pointer shrink-0"
                    title={isAr ? 'نسخ كود اللون' : 'Copy HEX'}
                  >
                    {isCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#A8CFC0]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span dir="ltr">{isCopied ? (isAr ? 'تم النسخ' : 'Copied') : color.hex}</span>
                  </button>
                </div>

                <p className="text-xs sm:text-sm text-[#F5F0E6]/80 font-medium leading-relaxed text-start">
                  {isAr ? color.descAr : color.descEn}
                </p>
              </LiquidGlassCard>
            );
          })}
        </div>

        {/* Studio Slogan Reveal */}
        <div className="my-8 sm:my-12 text-center">
          <ScrollReveal
            mode="enter"
            effect="rise"
            duration={0.9}
            highlightColor="#A8CFC0"
            containerClassName="my-2 sm:my-3"
            textClassName="text-xl sm:text-3xl md:text-5xl font-black text-[#FCFAF6] tracking-tight leading-[1.35] sm:leading-snug"
          >
            {isAr ? STUDIO_CONFIG.sloganAr : STUDIO_CONFIG.sloganEn}
          </ScrollReveal>
          <p className="text-xs sm:text-sm text-[#A8CFC0] font-bold max-w-lg mx-auto">
            {isAr
              ? 'مخرجات متكاملة تُسلَّم لك بجودة استثنائية وجاهزة للنشر الفوري'
              : 'End-to-end deliverables crafted for instant market authority'}
          </p>
        </div>

        {/* Spatial Bento Split: Deliverables Checklist + 4 Design Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="liquid-glass rounded-2xl sm:rounded-3xl p-3.5 sm:p-6">
              <div className="text-xs font-extrabold text-[#A8CFC0] mb-3 px-1 text-start">
                {isAr ? 'قائمة المخرجات المعتمدة' : 'Standard Studio Deliverables'}
              </div>
              <AnimatedList
                theme="dark"
                animation="pop"
                radius={16}
                gap={8}
                stagger={0.06}
                items={[
                  {
                    title: isAr ? 'الشعار الأصلي وملفات المتجه' : 'Original Logo & Vector Files',
                    description: isAr
                      ? 'SVG, PNG, PDF بدقة فائقة لكافة المنصات'
                      : 'SVG, PNG, PDF ready for every touchpoint',
                    meta: isAr ? 'مشمول' : 'Included',
                  },
                  {
                    title: isAr ? 'دليل الهوية البصرية الشامل' : 'Brand Identity Guidelines',
                    description: isAr
                      ? 'تنسيق الخطوط، الألوان، وقواعد الاستخدام'
                      : 'Typography, colors, and design standards',
                    meta: isAr ? 'مشمول' : 'Included',
                  },
                  {
                    title: isAr ? 'بوستات إعلانية توقف التمرير' : 'Scroll-Stopping Ad Posts',
                    description: isAr
                      ? 'تصاميم مخصصة للهواتف والإنستغرام'
                      : 'Engineered for high CTR on Instagram',
                    meta: isAr ? '1 د.أ / بوست' : '1 JOD / post',
                  },
                  {
                    title: isAr ? 'ريلز وموشن جرافيك عصري' : 'Modern Motion & Reels',
                    description: isAr
                      ? 'فيديوهات قصيرة جذابة ومونتاج حديث'
                      : 'Engaging short-form video storytelling',
                    meta: isAr ? '3 د.أ / فيديو' : '3 JOD / reel',
                  },
                  {
                    title: isAr ? 'موقع إلكتروني احترافي سريع' : 'Custom Pro Landing Page',
                    description: isAr
                      ? 'ربط فوري بالواتساب وإنستغرام للهواتف'
                      : 'Instant WhatsApp & Instagram inquiry flow',
                    meta: isAr ? '25 د.أ فقط' : '25 JOD only',
                  },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
            {designPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <LiquidGlassCard
                  key={pillar.titleEn}
                  variant="default"
                  tilt
                  tiltMax={4}
                  className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl text-start card-hover"
                >
                  <div className="flex items-center justify-between mb-3.5 sm:mb-5">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#287A76] to-[#124E52] text-[#FCFAF6] flex items-center justify-center shadow-[0_0_20px_rgba(40,122,118,0.35)] border border-[#A8CFC0]/25">
                      <Icon className="w-4 h-4 text-[#A8CFC0]" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#A8CFC0]/70 tabular-nums">
                      {pillar.num}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-black text-[#FCFAF6] mb-1.5">
                    {isAr ? pillar.titleAr : pillar.titleEn}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#F5F0E6]/75 font-medium leading-relaxed">
                    {isAr ? pillar.descAr : pillar.descEn}
                  </p>
                </LiquidGlassCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
