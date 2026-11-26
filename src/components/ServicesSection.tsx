import React from 'react';
import { PenTool, Video, Globe, Layers, ArrowUpRight } from 'lucide-react';
import { Language } from '../types';
import { LiquidGlassCard } from './motion/SpatialPrimitives';

interface ServicesSectionProps {
  lang: Language;
  onOpenInquiry: (serviceName?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenInquiry,
}) => {
  const isAr = lang === 'ar';

  const services = [
    {
      id: 'logo',
      num: '01',
      spanClass: 'lg:col-span-5',
      titleAr: 'تصميم الشعارات',
      titleEn: 'Logo Design',
      descAr:
        'شعار أصلي معتمد بنماذج متعددة واستخدامات أفقية وعمودية تناسب كافة المنصات والمطبوعات.',
      descEn:
        'Original, approved logo marks with versatile horizontal and vertical lockups ready for every surface.',
      icon: PenTool,
      elevated: false,
    },
    {
      id: 'branding',
      num: '02',
      spanClass: 'lg:col-span-7',
      titleAr: 'الهوية البصرية الكاملة',
      titleEn: 'Visual Identity Systems',
      descAr:
        'بناء هوية بصرية متناسقة الألوان والخطوط والأنماط الهندسية تمنح مشروعك حضوراً ثابتاً ومهيباً في السوق.',
      descEn:
        'Cohesive color systems, typography hierarchy, and architectural graphic standards that establish immediate market authority.',
      icon: Layers,
      elevated: true,
    },
    {
      id: 'social',
      num: '03',
      spanClass: 'lg:col-span-7',
      titleAr: 'بوستات وريلز السوشيال ميديا',
      titleEn: 'Social Posts & Reels Production',
      descAr:
        'تصاميم إعلانية ومونتاج ريلز احترافي يوقف التمرير ويضاعف تفاعل صفحتك على إنستغرام وتيك توك.',
      descEn:
        'Scroll-stopping campaign posters and high-retention reels crafted for reach, engagement, and inbound inquiries.',
      icon: Video,
      elevated: false,
    },
    {
      id: 'websites',
      num: '04',
      spanClass: 'lg:col-span-5',
      titleAr: 'مواقع إلكترونية احترافية',
      titleEn: 'Custom Websites',
      descAr:
        'مواقع فائقة السرعة متوافقة مع الهواتف تحوّل الزوار إلى اتصالات وطلبات مباشرة عبر واتساب.',
      descEn:
        'Ultra-fast responsive websites engineered to turn visitors into direct inquiries via WhatsApp.',
      icon: Globe,
      specialMeta: isAr ? 'عرض خاص · 25 د.أ' : 'Special Rate · 25 JOD',
      elevated: true,
    },
  ];

  return (
    <section id="services" className="py-12 sm:py-20 lg:py-24 relative bg-cream-luxury text-[#182321] overflow-hidden border-b border-[#124E52]/10">
      {/* Subtle Ambient Mint & Teal Light */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute top-10 start-1/3 w-[440px] sm:w-[520px] h-[360px] sm:h-[420px] rounded-full bg-[#A8CFC0]/28 blur-[100px] sm:blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse bottom-0 end-10 absolute w-[360px] sm:w-[420px] h-[360px] sm:h-[420px] rounded-full bg-[#287A76]/14 blur-[95px] sm:blur-[110px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12 text-start">
          <div className="max-w-2xl">
            <div className="text-[11px] sm:text-sm font-extrabold text-[#287A76] mb-2 tracking-wide">
              {isAr ? 'خدمات الاستوديو المتخصصة' : 'Core Studio Capabilities'}
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-[#182321] tracking-tight leading-[1.24] sm:leading-tight text-balance">
              {isAr ? (
                <>
                  الهوية، والمحتوى، والموقع —{' '}
                  <span className="text-gradient-teal">تحت سقف واحد</span>
                </>
              ) : (
                <>
                  Identity, Content, and Web —{' '}
                  <span className="text-gradient-teal">Under One Roof</span>
                </>
              )}
            </h2>
          </div>

          <p className="text-xs sm:text-sm md:text-base text-[#182321]/75 font-medium max-w-sm leading-relaxed">
            {isAr
              ? 'كل ما يحتاجه محلك أو علامتك لتظهر بصورة احترافية ومتكاملة على الإنترنت.'
              : 'Everything your business needs to establish an authoritative digital presence.'}
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid: Cream Glass paired with Deep Petrol Elevated */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 lg:gap-6">
          {services.map((srv) => {
            const Icon = srv.icon;
            const isElevated = srv.elevated;
            return (
              <LiquidGlassCard
                key={srv.id}
                variant={isElevated ? 'elevated' : 'cream'}
                shimmer={isElevated}
                tilt
                tiltMax={4}
                className={`${srv.spanClass} rounded-2xl sm:rounded-[28px] p-5 sm:p-7 flex flex-col justify-between text-start ${
                  isElevated ? 'card-hover-dark text-[#FCFAF6]' : 'card-hover-cream text-[#182321]'
                }`}
              >
                <div className="flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 sm:mb-5">
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <div
                          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 ${
                            isElevated
                              ? 'bg-[#FCFAF6]/12 border border-[#A8CFC0]/35 text-[#A8CFC0] shadow-[0_0_20px_rgba(168,207,192,0.22)]'
                              : 'bg-gradient-to-br from-[#124E52] to-[#287A76] border border-[#124E52]/20 text-[#F5F0E6] shadow-[0_8px_20px_-6px_rgba(18,78,82,0.35)]'
                          }`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isElevated ? 'text-[#A8CFC0]/80' : 'text-[#287A76]'
                          }`}
                        >
                          {srv.num}
                        </span>
                      </div>

                      {srv.specialMeta && (
                        <span className="text-[11px] sm:text-xs font-extrabold text-[#A8CFC0] tabular-nums">
                          {srv.specialMeta}
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-lg sm:text-2xl font-black mb-1.5 sm:mb-2.5 tracking-tight ${
                        isElevated ? 'text-[#FCFAF6]' : 'text-[#182321]'
                      }`}
                    >
                      {isAr ? srv.titleAr : srv.titleEn}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm leading-relaxed font-medium mb-4 sm:mb-6 max-w-xl ${
                        isElevated ? 'text-[#F5F0E6]/82' : 'text-[#182321]/75'
                      }`}
                    >
                      {isAr ? srv.descAr : srv.descEn}
                    </p>
                  </div>

                  <div
                    className={`pt-3.5 flex items-center justify-between gap-3 border-t ${
                      isElevated ? 'border-[#F5F0E6]/15' : 'border-[#124E52]/12'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onOpenInquiry(isAr ? srv.titleAr : srv.titleEn)}
                      className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-black transition-colors cursor-pointer ${
                        isElevated
                          ? 'text-[#FCFAF6] hover:text-[#A8CFC0]'
                          : 'text-[#124E52] hover:text-[#287A76]'
                      }`}
                    >
                      <span>{isAr ? 'اطلب الخدمة الآن' : 'Request Service'}</span>
                      <ArrowUpRight className={`w-4 h-4 ${isElevated ? 'text-[#A8CFC0]' : 'text-[#287A76]'}`} />
                    </button>

                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isElevated ? 'text-[#F5F0E6]/50' : 'text-[#124E52]/55'
                      }`}
                    >
                      STUDIO ADAM
                    </span>
                  </div>
                </div>
              </LiquidGlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};
