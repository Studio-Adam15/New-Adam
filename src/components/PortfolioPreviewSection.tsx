import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Volume2,
  VolumeX,
  ArrowUpRight,
  Layers,
  Film,
  Image as ImageIcon,
  Monitor,
  ExternalLink,
} from 'lucide-react';
import { Language } from '../types';
import {
  PORTFOLIO_VIDEOS,
  PORTFOLIO_DESIGNS,
  PORTFOLIO_WEBSITES,
  PortfolioItem,
} from '../data/portfolioData';
import { LiquidGlassCard, MagneticButton } from './motion/SpatialPrimitives';

interface PortfolioPreviewSectionProps {
  lang: Language;
  onOpenPortfolioPage: () => void;
}

type PreviewTab = 'films' | 'social' | 'websites';

interface PreviewVideoCardProps {
  item: PortfolioItem;
  isAr: boolean;
  onOpenPortfolioPage: () => void;
}

const PreviewVideoCard: React.FC<PreviewVideoCardProps> = ({
  item,
  isAr,
  onOpenPortfolioPage,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const handleMouseEnter = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const handleMouseLeave = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    setIsPlaying(false);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={togglePlay}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenPortfolioPage();
        }
      }}
      className="group relative rounded-2xl overflow-hidden bg-[#182321] border border-[#124E52]/25 aspect-[9/16] cursor-pointer shadow-[0_22px_50px_-15px_rgba(18,78,82,0.28)] transition-all duration-500 hover:border-[#287A76] hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124E52]"
    >
      <video
        ref={videoRef}
        src={`${item.src}#t=0.8`}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />

      {/* Top Glass Sound & Explore Controls */}
      <div className="absolute top-2.5 sm:top-3 inset-x-2.5 sm:inset-x-3 z-20 flex items-center justify-between gap-1.5">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? (isAr ? 'تشغيل الصوت' : 'Unmute video') : (isAr ? 'كتم الصوت' : 'Mute video')}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#182321]/78 hover:bg-[#124E52]/95 backdrop-blur-md text-[#FCFAF6] border border-[#F5F0E6]/25 flex items-center justify-center transition-all cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A8CFC0]" /> : <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A8CFC0]" />}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpenPortfolioPage();
          }}
          aria-label={isAr ? 'عرض كل الأعمال' : 'View full portfolio'}
          className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-[#182321]/78 hover:bg-[#124E52] backdrop-blur-md text-[#FCFAF6] border border-[#F5F0E6]/25 text-[10px] sm:text-[11px] font-extrabold inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>{isAr ? 'المعرض' : 'Portfolio'}</span>
          <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#A8CFC0]" />
        </button>
      </div>

      {/* Center Play Indicator */}
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
          isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#F5F0E6]/95 text-[#182321] shadow-[0_0_24px_rgba(168,207,192,0.5)] flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ms-0.5" />
        </div>
      </div>

      {/* Bottom Contrast Scrim */}
      <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-4 bg-gradient-to-t from-[#182321]/95 via-[#182321]/72 to-transparent text-[#FCFAF6] text-start">
        <div className="text-[10px] sm:text-[11px] font-bold text-[#A8CFC0] flex items-center gap-1 truncate">
          <span>{isAr ? item.clientAr : item.clientEn}</span>
          <span aria-hidden="true">·</span>
          <span>{isAr ? item.categoryAr : item.categoryEn}</span>
        </div>
        <h4 className="font-black text-xs sm:text-sm md:text-base leading-snug mt-0.5 text-[#FCFAF6] line-clamp-1">
          {isAr ? item.titleAr : item.titleEn}
        </h4>
      </div>
    </div>
  );
};

export const PortfolioPreviewSection: React.FC<PortfolioPreviewSectionProps> = ({
  lang,
  onOpenPortfolioPage,
}) => {
  const isAr = lang === 'ar';
  const [activeTab, setActiveTab] = useState<PreviewTab>('films');

  const featuredVideos = PORTFOLIO_VIDEOS.slice(0, 2);
  const featuredDesigns = PORTFOLIO_DESIGNS.slice(0, 2);
  const featuredWebsites = PORTFOLIO_WEBSITES.slice(0, 2);

  const totalCount =
    PORTFOLIO_VIDEOS.length + PORTFOLIO_DESIGNS.length + PORTFOLIO_WEBSITES.length;

  const tabs: Array<{ key: PreviewTab; label: string; count: number; icon: React.ElementType }> = [
    { key: 'films', label: isAr ? 'الأفلام' : 'Films', count: PORTFOLIO_VIDEOS.length, icon: Film },
    { key: 'social', label: isAr ? 'التصاميم' : 'Social', count: PORTFOLIO_DESIGNS.length, icon: ImageIcon },
    { key: 'websites', label: isAr ? 'المواقع' : 'Websites', count: PORTFOLIO_WEBSITES.length, icon: Monitor },
  ];

  return (
    <section id="portfolio" className="py-12 sm:py-20 relative bg-cream-luxury text-[#182321] overflow-hidden border-y border-[#124E52]/10">
      {/* Ambient Teal & Soft Mint Light Behind Cream Glass */}
      <div
        aria-hidden="true"
        className="animate-orb-slow absolute -top-28 -end-20 w-[440px] sm:w-[520px] h-[440px] sm:h-[520px] rounded-full pointer-events-none blur-[100px] sm:blur-[115px]"
        style={{
          background: 'radial-gradient(circle, rgba(40, 122, 118, 0.2), rgba(168, 207, 192, 0.25) 50%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="animate-orb-reverse absolute -bottom-28 -start-20 w-[380px] sm:w-[460px] h-[380px] sm:h-[460px] rounded-full pointer-events-none blur-[95px] sm:blur-[110px]"
        style={{
          background: 'radial-gradient(circle, rgba(168, 207, 192, 0.35), transparent 72%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
        <LiquidGlassCard variant="cream" shimmer className="rounded-3xl sm:rounded-[34px] p-4 sm:p-8 lg:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Editorial Copy + Interactive Discipline Switcher + CTA */}
            <div className="lg:col-span-5 text-start flex flex-col justify-center">
              <div className="text-[11px] sm:text-sm font-extrabold text-[#287A76] mb-2 tracking-wide">
                {isAr ? 'معرض الأعمال المختارة · STUDIO ADAM' : 'Selected Works · STUDIO ADAM'}
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#182321] leading-[1.25] sm:leading-tight mb-3 tracking-tight text-balance">
                {isAr
                  ? 'شاهد جودة أعمالنا على أرض الواقع'
                  : 'Crafted Visual Stories Across Film, Social & Web'}
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-[#182321]/75 font-medium leading-relaxed mb-5">
                {isAr
                  ? 'استكشف معرض الأعمال المستقل المصنّف إلى ثلاثة مسارات متخصصة: الأفلام الإعلانية، تصاميم السوشيال ميديا، وتجارب الويب التفاعلية.'
                  : 'Explore our dedicated agency showcase organized across three specialized disciplines: Advertising Films, Social Media Design, and Interactive Websites.'}
              </p>

              {/* Interactive Segmented Control for In-Place Discipline Preview */}
              <div
                role="tablist"
                aria-label={isAr ? 'معاينة التخصصات' : 'Preview disciplines'}
                className="w-full sm:w-auto grid grid-cols-3 sm:inline-flex items-center gap-1 p-1.5 rounded-2xl bg-[#124E52]/8 border border-[#124E52]/15 mb-5 self-start"
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveTab(tab.key)}
                      className={`inline-flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3.5 py-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#124E52] text-[#FCFAF6] shadow-[0_6px_18px_rgba(18,78,82,0.28)]'
                          : 'text-[#182321]/75 hover:text-[#124E52] hover:bg-[#FCFAF6]/70'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{tab.label}</span>
                      <span className={`font-mono text-[10px] sm:text-[11px] tabular-nums ${active ? 'text-[#A8CFC0]' : 'opacity-70'}`}>
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div>
                <MagneticButton
                  type="button"
                  onClick={onOpenPortfolioPage}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 sm:py-3.5 rounded-full bg-[#124E52] hover:bg-[#287A76] text-[#FCFAF6] text-xs sm:text-sm font-black shadow-[0_12px_28px_-8px_rgba(18,78,82,0.45)] hover:shadow-[0_16px_36px_-8px_rgba(40,122,118,0.55)] active:scale-95 transition-all cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Layers className="w-4 h-4 text-[#A8CFC0]" />
                  <span>
                    {isAr ? `عرض الأعمال (${totalCount} عملاً)` : `Explore Full Portfolio (${totalCount})`}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#A8CFC0]" />
                </MagneticButton>
              </div>
            </div>

            {/* Interactive Right Showcase Viewport */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {activeTab === 'films' && (
                  <motion.div
                    key="films"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-2 gap-2.5 sm:gap-5"
                  >
                    {featuredVideos.map((video) => (
                      <PreviewVideoCard
                        key={video.id}
                        item={video}
                        isAr={isAr}
                        onOpenPortfolioPage={onOpenPortfolioPage}
                      />
                    ))}
                  </motion.div>
                )}

                {activeTab === 'social' && (
                  <motion.div
                    key="social"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-2 gap-2.5 sm:gap-5"
                  >
                    {featuredDesigns.map((design) => (
                      <button
                        key={design.id}
                        type="button"
                        onClick={onOpenPortfolioPage}
                        className="group relative rounded-2xl overflow-hidden border border-[#124E52]/20 bg-[#182321] aspect-[4/5] text-start cursor-pointer shadow-[0_20px_48px_-14px_rgba(18,78,82,0.22)] hover:border-[#287A76] transition-all"
                      >
                        <img
                          src={design.src}
                          alt={isAr ? design.titleAr : design.titleEn}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                        />
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#182321]/95 via-[#182321]/70 to-transparent">
                          <div className="text-[11px] font-bold text-[#A8CFC0] truncate">
                            {isAr ? design.clientAr : design.clientEn} · {isAr ? design.categoryAr : design.categoryEn}
                          </div>
                          <div className="text-sm font-black text-[#FCFAF6] mt-0.5">
                            {isAr ? design.titleAr : design.titleEn}
                          </div>
                        </div>
                      </button>
                    ))}
                  </motion.div>
                )}

                {activeTab === 'websites' && (
                  <motion.div
                    key="websites"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-1 gap-4"
                  >
                    {featuredWebsites.map((site) => (
                      <a
                        key={site.id}
                        href={site.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid grid-cols-1 sm:grid-cols-12 gap-4 items-center rounded-2xl p-3.5 bg-[#FCFAF6]/90 border border-[#124E52]/15 hover:border-[#287A76]/60 shadow-[0_12px_32px_-12px_rgba(18,78,82,0.14)] transition-all"
                      >
                        <div className="sm:col-span-6 aspect-[16/9] rounded-xl overflow-hidden bg-[#182321]">
                          <img
                            src={site.src}
                            alt={isAr ? site.titleAr : site.titleEn}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="sm:col-span-6 text-start px-1">
                          <div className="text-xs font-mono font-bold text-[#287A76] mb-1">
                            {site.year} · {isAr ? site.formatAr : site.formatEn}
                          </div>
                          <h4 className="text-lg font-black text-[#182321] mb-1">
                            {isAr ? site.titleAr : site.titleEn}
                          </h4>
                          <p className="text-xs text-[#182321]/70 font-medium line-clamp-2 mb-3">
                            {isAr ? site.briefAr : site.briefEn}
                          </p>
                          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#124E52] group-hover:text-[#287A76]">
                            <span>{isAr ? 'زيارة الموقع الحي' : 'Visit Live Site'}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </LiquidGlassCard>
      </div>
    </section>
  );
};
