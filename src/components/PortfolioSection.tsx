import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Calculator,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { Language } from '../types';
import {
  PORTFOLIO_VIDEOS,
  PORTFOLIO_DESIGNS,
  PORTFOLIO_WEBSITES,
  PortfolioItem,
} from '../data/portfolioData';
import { STUDIO_CONFIG } from '../data/brandingData';
import { useSmoothScroll } from './providers/SmoothScrollProvider';
import { LiquidGlassCard, MagneticButton } from './motion/SpatialPrimitives';

interface PortfolioSectionProps {
  lang: Language;
  onOpenInquiry: (initialPackage?: string) => void;
  onBackHome: () => void;
  onGoToCalculator: () => void;
}

type CategoryKey = 'films' | 'social' | 'websites';
type ViewMode = 'all' | 'focus';

interface VideoCardProps {
  item: PortfolioItem;
  isAr: boolean;
  onOpen: (item: PortfolioItem) => void;
  featured?: boolean;
}

const VideoFilmCard: React.FC<VideoCardProps> = ({
  item,
  isAr,
  onOpen,
  featured = false,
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
      role="button"
      tabIndex={0}
      onClick={() => onOpen(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(item);
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-2xl overflow-hidden bg-[#182321] border border-[#A8CFC0]/20 aspect-[9/16] cursor-pointer shadow-[0_24px_60px_-15px_rgba(8,16,15,0.85)] transition-all duration-500 hover:border-[#A8CFC0]/65 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8CFC0] ${
        featured ? 'w-full max-w-[340px] mx-auto lg:mx-0' : 'w-full'
      }`}
    >
      <video
        ref={videoRef}
        src={`${item.src}#t=0.8`}
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
      />

      {/* Top Glass Controls */}
      <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? (isAr ? 'تشغيل الصوت' : 'Unmute film') : (isAr ? 'كتم الصوت' : 'Mute film')}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#182321]/75 hover:bg-[#124E52]/95 backdrop-blur-md text-[#FCFAF6] border border-[#F5F0E6]/25 flex items-center justify-center transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-[#A8CFC0]" /> : <Volume2 className="w-4 h-4 text-[#A8CFC0]" />}
        </button>

        <span
          className="w-10 h-10 rounded-full bg-[#182321]/75 group-hover:bg-[#A8CFC0] backdrop-blur-md text-[#FCFAF6] group-hover:text-[#182321] border border-[#F5F0E6]/25 flex items-center justify-center transition-colors"
          aria-hidden="true"
        >
          <Maximize2 className="w-4 h-4" />
        </span>
      </div>

      {/* Centered Play Button */}
      <div
        className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${
          isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      >
        <div className="w-14 h-14 rounded-full bg-[#F5F0E6]/95 text-[#182321] shadow-[0_0_32px_rgba(168,207,192,0.5)] flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-[#A8CFC0]">
          <Play className="w-5 h-5 fill-current ms-0.5" />
        </div>
      </div>

      {/* Bottom Contrast Scrim & Metadata */}
      <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#182321]/95 via-[#182321]/72 to-transparent text-[#FCFAF6] text-start">
        <div className="text-[11px] font-bold text-[#A8CFC0] flex items-center gap-1.5 truncate">
          <span>{isAr ? item.clientAr : item.clientEn}</span>
          <span aria-hidden="true">·</span>
          <span>{isAr ? item.categoryAr : item.categoryEn}</span>
        </div>
        <h4 className="font-black text-base sm:text-lg leading-snug mt-1 text-[#FCFAF6]">
          {isAr ? item.titleAr : item.titleEn}
        </h4>
      </div>
    </div>
  );
};

interface SocialDesignCardProps {
  item: PortfolioItem;
  isAr: boolean;
  onOpen: (item: PortfolioItem) => void;
}

const SocialDesignCard: React.FC<SocialDesignCardProps> = ({ item, isAr, onOpen }) => {
  const isSquareLogo = item.aspect === '1/1';

  return (
    <article className="group flex flex-col">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen(item);
          }
        }}
        className={`relative rounded-2xl overflow-hidden border border-[#124E52]/18 cursor-pointer transition-all duration-500 hover:border-[#287A76] hover:shadow-[0_24px_50px_-14px_rgba(18,78,82,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#124E52] ${
          isSquareLogo ? 'aspect-square bg-[#182321]' : 'aspect-[4/5] bg-[#182321]'
        }`}
      >
        <img
          src={item.src}
          alt={isAr ? item.titleAr : item.titleEn}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
            isSquareLogo ? 'object-contain p-6 sm:p-8' : 'object-cover'
          }`}
        />

        <div className="absolute inset-0 bg-[#182321]/0 group-hover:bg-[#182321]/25 transition-colors duration-300 pointer-events-none flex items-end justify-end p-4">
          <span className="w-10 h-10 rounded-full bg-[#F5F0E6]/95 text-[#182321] shadow-lg flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Maximize2 className="w-4 h-4" />
          </span>
        </div>
      </div>

      {/* Unboxed Editorial Caption */}
      <div className="pt-3.5 px-1 text-start">
        <div className="text-xs font-bold text-[#287A76] flex items-center gap-1.5 truncate">
          <span>{isAr ? item.clientAr : item.clientEn}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#182321]/65">{isAr ? item.categoryAr : item.categoryEn}</span>
        </div>
        <h4 className="font-black text-base text-[#182321] mt-0.5 leading-snug group-hover:text-[#124E52] transition-colors">
          {isAr ? item.titleAr : item.titleEn}
        </h4>
      </div>
    </article>
  );
};

interface WebsiteShowcaseCardProps {
  site: PortfolioItem;
  indexNumber: string;
  isAr: boolean;
  reversed?: boolean;
  onInspect: (item: PortfolioItem) => void;
}

const WebsiteShowcaseCard: React.FC<WebsiteShowcaseCardProps> = ({
  site,
  indexNumber,
  isAr,
  reversed = false,
  onInspect,
}) => {
  const urlDisplay = site.websiteUrl?.replace(/^https?:\/\//, '') || '';

  return (
    <LiquidGlassCard shimmer className="rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10">
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-10 items-center ${
          reversed ? 'lg:[&>*:first-child]:order-2' : ''
        }`}
      >
        {/* Browser Frame */}
        <div className="lg:col-span-7">
          <a
            href={site.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl sm:rounded-2xl overflow-hidden border border-[#F5F0E6]/18 bg-[#182321] shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:border-[#A8CFC0]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8CFC0]"
            aria-label={`${isAr ? 'زيارة موقع' : 'Visit website'} ${site.titleEn}`}
          >
            <div className="px-3 py-2 sm:px-4 sm:py-3 bg-[#124E52]/55 border-b border-[#F5F0E6]/12 flex items-center justify-between gap-2 sm:gap-3">
              <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#A8CFC0]/45" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F5F0E6]/25" />
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F5F0E6]/15" />
              </div>

              <div
                dir="ltr"
                className="flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-[#182321]/90 border border-[#F5F0E6]/12 text-[11px] sm:text-xs font-mono text-[#F5F0E6]/85 truncate max-w-[175px] min-[375px]:max-w-[230px] sm:max-w-xs"
              >
                <Lock className="w-3 h-3 text-[#A8CFC0] shrink-0" />
                <span className="truncate">{urlDisplay}</span>
              </div>

              <span className="text-[#A8CFC0] opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0">
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="relative aspect-[16/9] bg-[#182321] overflow-hidden">
              <img
                src={site.src}
                alt={`${isAr ? site.titleAr : site.titleEn} — ${urlDisplay}`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </div>
          </a>
        </div>

        {/* Project Details */}
        <div className="lg:col-span-5 text-start flex flex-col justify-center">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#A8CFC0] mb-3 tabular-nums">
            <span>{indexNumber}</span>
            <span aria-hidden="true" className="text-[#F5F0E6]/25">·</span>
            <span className="text-[#F5F0E6]/70">{site.year}</span>
            <span aria-hidden="true" className="text-[#F5F0E6]/25">·</span>
            <span className="font-sans text-[#F5F0E6]/85">{isAr ? site.formatAr : site.formatEn}</span>
          </div>

          <h3 className="text-xl sm:text-4xl font-black text-[#FCFAF6] tracking-tight mb-1.5 sm:mb-2">
            {isAr ? site.titleAr : site.titleEn}
          </h3>

          <p className="text-xs sm:text-sm font-extrabold text-[#A8CFC0] mb-3 sm:mb-4">
            {isAr ? site.clientAr : site.clientEn}
          </p>

          <p className="text-sm sm:text-base text-[#F5F0E6]/85 font-medium leading-relaxed mb-4 sm:mb-5">
            {isAr ? site.briefAr : site.briefEn}
          </p>

          {(site.deliverablesEn || site.deliverablesAr) && (
            <div className="text-xs font-bold text-[#F5F0E6]/65 pb-4 mb-4 sm:pb-6 sm:mb-6 border-b border-[#F5F0E6]/12">
              {isAr ? site.deliverablesAr : site.deliverablesEn}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href={site.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black shadow-[0_0_24px_rgba(168,207,192,0.28)] transition-all whitespace-nowrap shrink-0"
            >
              <span>{isAr ? 'زيارة الموقع' : 'VISIT WEBSITE'}</span>
              <ArrowUpRight className="w-4 h-4 text-[#124E52]" />
            </a>

            <button
              type="button"
              onClick={() => onInspect(site)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#FCFAF6]/[0.07] hover:bg-[#287A76]/40 text-[#FCFAF6] border border-[#F5F0E6]/18 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Maximize2 className="w-4 h-4 text-[#A8CFC0]" />
              <span>{isAr ? 'تكبير المعاينة' : 'Expand View'}</span>
            </button>
          </div>
        </div>
      </div>
    </LiquidGlassCard>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  lang,
  onOpenInquiry,
  onBackHome,
  onGoToCalculator,
}) => {
  const isAr = lang === 'ar';
  const { scrollTo } = useSmoothScroll();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('films');
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const visibleList: PortfolioItem[] =
    viewMode === 'all'
      ? [...PORTFOLIO_VIDEOS, ...PORTFOLIO_DESIGNS, ...PORTFOLIO_WEBSITES]
      : activeCategory === 'films'
      ? PORTFOLIO_VIDEOS
      : activeCategory === 'social'
      ? PORTFOLIO_DESIGNS
      : PORTFOLIO_WEBSITES;

  const categories: Array<{
    key: CategoryKey;
    num: string;
    labelEn: string;
    labelAr: string;
    count: number;
  }> = [
    {
      key: 'films',
      num: '01',
      labelEn: 'Advertising Films',
      labelAr: 'الأفلام الإعلانية',
      count: PORTFOLIO_VIDEOS.length,
    },
    {
      key: 'social',
      num: '02',
      labelEn: 'Social Media Design',
      labelAr: 'تصاميم السوشيال ميديا',
      count: PORTFOLIO_DESIGNS.length,
    },
    {
      key: 'websites',
      num: '03',
      labelEn: 'Website Design',
      labelAr: 'تصميم المواقع',
      count: PORTFOLIO_WEBSITES.length,
    },
  ];

  useEffect(() => {
    if (viewMode !== 'all') return;

    const sectionIds: Array<{ id: string; key: CategoryKey }> = [
      { id: 'cat-films', key: 'films' },
      { id: 'cat-social', key: 'social' },
      { id: 'cat-websites', key: 'websites' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const match = sectionIds.find((s) => s.id === entry.target.id);
            if (match) setActiveCategory(match.key);
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [viewMode]);

  const handleCategoryJump = (key: CategoryKey) => {
    setActiveCategory(key);
    if (viewMode === 'all') {
      const targetEl = document.getElementById(`cat-${key}`);
      if (targetEl) {
        scrollTo(targetEl, { offset: -92, duration: 0.95 });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = useCallback(() => {
    if (!selectedItem) return;
    const idx = visibleList.findIndex((x) => x.id === selectedItem.id);
    if (idx === -1) return;
    const prevIdx = (idx - 1 + visibleList.length) % visibleList.length;
    setSelectedItem(visibleList[prevIdx]);
  }, [selectedItem, visibleList]);

  const handleNext = useCallback(() => {
    if (!selectedItem) return;
    const idx = visibleList.findIndex((x) => x.id === selectedItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + 1) % visibleList.length;
    setSelectedItem(visibleList[nextIdx]);
  }, [selectedItem, visibleList]);

  useEffect(() => {
    if (!selectedItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowRight') isAr ? handlePrev() : handleNext();
      if (e.key === 'ArrowLeft') isAr ? handleNext() : handlePrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedItem, handlePrev, handleNext, isAr]);

  const leadFilm = PORTFOLIO_VIDEOS[0];
  const remainingFilms = PORTFOLIO_VIDEOS.slice(1);

  const pizzeriaCampaign = PORTFOLIO_DESIGNS.filter((d) => d.campaignGroup === 'pizzeria');
  const foodBevCampaign = PORTFOLIO_DESIGNS.filter((d) => d.campaignGroup === 'food-bev');
  const luxuryBeautyCampaign = PORTFOLIO_DESIGNS.filter((d) => d.campaignGroup === 'luxury-beauty');

  const totalCount =
    PORTFOLIO_VIDEOS.length + PORTFOLIO_DESIGNS.length + PORTFOLIO_WEBSITES.length;

  const showFilms = viewMode === 'all' || activeCategory === 'films';
  const showSocial = viewMode === 'all' || activeCategory === 'social';
  const showWebsites = viewMode === 'all' || activeCategory === 'websites';

  return (
    <div id="portfolio" className="min-h-[80vh] relative bg-petrol-cinema">
      {/* Page Top Header on Warm Cream Luxury Canvas */}
      <div className="bg-cream-luxury text-[#182321] pt-6 pb-8 sm:pt-12 sm:pb-16 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="animate-orb-slow -top-24 -end-20 absolute w-[480px] h-[480px] rounded-full bg-[#A8CFC0]/30 blur-[115px] pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-5 sm:mb-8 flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full liquid-glass-cream hover:border-[#287A76] text-xs sm:text-sm font-extrabold text-[#124E52] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              {isAr ? <ArrowRight className="w-4 h-4 text-[#287A76]" /> : <ArrowLeft className="w-4 h-4 text-[#287A76]" />}
              <span>{isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
            </button>

            <div className="text-[11px] sm:text-xs font-bold text-[#182321]/70 whitespace-nowrap tabular-nums flex items-center gap-1.5">
              <span dir="ltr">{STUDIO_CONFIG.instagramHandle}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#124E52] font-black">
                {totalCount} {isAr ? 'عملاً' : 'Selected Works'}
              </span>
            </div>
          </div>

          {/* Hero Editorial Intro */}
          <header className="max-w-4xl text-start">
            <div className="text-xs sm:text-sm font-extrabold text-[#287A76] tracking-wide mb-2.5 sm:mb-3">
              {isAr ? 'أعمال مختارة · STUDIO ADAM' : 'Selected Works · STUDIO ADAM'}
            </div>

            <h1 className="text-[clamp(1.75rem,5vw,3.75rem)] font-black text-[#182321] tracking-tight leading-[1.24] sm:leading-[1.14] mb-3.5 sm:mb-5 text-balance">
              {isAr ? (
                <>
                  أعمال تُصنع لتبقى في الذاكرة{' '}
                  <span className="text-gradient-teal">وتدفع العلامات للأمام.</span>
                </>
              ) : (
                <>
                  Creative Direction Crafted to{' '}
                  <span className="text-gradient-teal">Move Brands Forward.</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-lg text-[#182321]/75 font-medium leading-relaxed max-w-2xl">
              {isAr
                ? 'ثلاثة مسارات متخصصة — أفلام إعلانية، حملات سوشيال ميديا، ومواقع رقمية — لكل مسار لغته البصرية ومساحته المستقلة.'
                : 'Three distinct creative disciplines — Advertising Films, Social Media Campaigns, and Website Design — each curated in its own editorial space.'}
            </p>
          </header>
        </div>
      </div>

      {/* Sticky Liquid Glass Category Jump & Mode Bar */}
      <div className="sticky top-[56px] sm:top-[64px] lg:top-[70px] z-30 bg-[#182321]/90 backdrop-blur-2xl border-y border-[#A8CFC0]/18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3">
          <nav
            aria-label={isAr ? 'أقسام الأعمال' : 'Portfolio categories'}
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => handleCategoryJump(cat.key)}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#287A76] text-[#FCFAF6] shadow-[0_0_22px_rgba(40,122,118,0.5)] border border-[#A8CFC0]/45'
                      : 'bg-[#FCFAF6]/[0.06] text-[#F5F0E6]/80 border border-[#F5F0E6]/12 hover:bg-[#124E52]/45'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isActive ? 'text-[#A8CFC0]' : 'text-[#F5F0E6]/50'
                    }`}
                  >
                    {cat.num}
                  </span>
                  <span aria-hidden="true" className="opacity-40">·</span>
                  <span>{isAr ? cat.labelAr : cat.labelEn}</span>
                </button>
              );
            })}
          </nav>

          <div className="inline-flex items-center p-0.5 sm:p-1 bg-[#FCFAF6]/[0.06] border border-[#F5F0E6]/12 rounded-full self-start sm:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-[#F5F0E6] text-[#182321]'
                  : 'text-[#F5F0E6]/70 hover:text-[#FCFAF6]'
              }`}
            >
              {isAr ? 'جميع الأقسام' : 'All Chapters'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('focus')}
              className={`px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'focus'
                  ? 'bg-[#F5F0E6] text-[#182321]'
                  : 'text-[#F5F0E6]/70 hover:text-[#FCFAF6]'
              }`}
            >
              {isAr ? 'تركيز القسم المختار' : 'Focused View'}
            </button>
          </div>
        </div>
      </div>

      {/* Category Sections */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode === 'focus' ? activeCategory : 'all-chapters'}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* CATEGORY 01 — ADVERTISING FILMS (DEEP PETROL CINEMA) */}
          {showFilms && (
            <section id="cat-films" className="scroll-mt-32 py-10 sm:py-16 lg:py-20 bg-petrol-cinema">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <LiquidGlassCard variant="elevated" shimmer className="rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-14">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-7 mb-7 sm:pb-10 sm:mb-10 border-b border-[#F5F0E6]/14 text-start">
                    <div className="max-w-2xl">
                      <div className="font-mono text-xs sm:text-sm font-bold text-[#A8CFC0] tracking-wide mb-2 sm:mb-3 tabular-nums">
                        {isAr ? '01 · الإنتاج المرئي' : '01 · Commercial Reels'}
                      </div>
                      <h2 className="text-2xl sm:text-5xl font-black text-[#FCFAF6] tracking-tight mb-2 sm:mb-3">
                        {isAr ? 'الأفلام الإعلانية' : 'Advertising Films'}
                      </h2>
                      <p className="text-sm sm:text-xl font-bold text-[#A8CFC0]">
                        {isAr ? 'قصص تحرّك العلامات التجارية.' : 'Stories that move brands.'}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-[#F5F0E6]/80 font-medium max-w-sm leading-relaxed">
                      {isAr
                        ? 'إخراج ومونتاج إعلانات سينمائية عالية الاحتفاظ بالمشاهد — مرّر للمعاينة أو اضغط لفتح المشغّل الكامل.'
                        : 'Director-led commercial reels engineered for retention — hover any film to preview or click for full cinema playback.'}
                    </p>
                  </div>

                  {leadFilm && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pb-12 mb-12 border-b border-[#F5F0E6]/14">
                      <div className="lg:col-span-5 flex justify-center lg:justify-start">
                        <VideoFilmCard
                          item={leadFilm}
                          isAr={isAr}
                          onOpen={setSelectedItem}
                          featured
                        />
                      </div>

                      <div className="lg:col-span-7 text-start">
                        <div className="text-xs font-mono font-bold text-[#A8CFC0] mb-3 tabular-nums">
                          {isAr ? 'العمل الرئيسي · 01' : 'Lead Feature · Film 01'}
                        </div>

                        <h3 className="text-2xl sm:text-4xl font-black text-[#FCFAF6] leading-tight mb-3">
                          {isAr ? leadFilm.titleAr : leadFilm.titleEn}
                        </h3>

                        <div className="text-sm font-bold text-[#A8CFC0] flex items-center gap-2 mb-6">
                          <span>{isAr ? leadFilm.clientAr : leadFilm.clientEn}</span>
                          <span aria-hidden="true">·</span>
                          <span>{isAr ? leadFilm.categoryAr : leadFilm.categoryEn}</span>
                        </div>

                        <p className="text-sm sm:text-base text-[#F5F0E6]/85 font-medium leading-relaxed max-w-xl mb-8">
                          {isAr ? leadFilm.briefAr : leadFilm.briefEn}
                        </p>

                        <div className="flex flex-wrap items-center gap-3">
                          <MagneticButton
                            type="button"
                            onClick={() => setSelectedItem(leadFilm)}
                            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black transition-colors cursor-pointer whitespace-nowrap shadow-[0_0_24px_rgba(168,207,192,0.3)]"
                          >
                            <Play className="w-4 h-4 fill-current text-[#124E52]" />
                            <span>{isAr ? 'شاهد الفيلم كاملاً' : 'Watch Full Film'}</span>
                          </MagneticButton>

                          <button
                            type="button"
                            onClick={() =>
                              onOpenInquiry(
                                isAr ? 'طلب فيلم إعلاني مشابه' : 'Custom Advertising Film Inquiry'
                              )
                            }
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#FCFAF6]/[0.08] hover:bg-[#287A76]/45 text-[#FCFAF6] border border-[#F5F0E6]/18 text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>{isAr ? 'اطلب فيلماً مشابهاً' : 'Commission Similar Film'}</span>
                            <ArrowUpRight className="w-4 h-4 text-[#A8CFC0]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {remainingFilms.map((film) => (
                      <VideoFilmCard
                        key={film.id}
                        item={film}
                        isAr={isAr}
                        onOpen={setSelectedItem}
                      />
                    ))}
                  </div>
                </LiquidGlassCard>
              </div>
            </section>
          )}

          {/* CATEGORY 02 — SOCIAL MEDIA DESIGN (WARM CREAM LUXURY) */}
          {showSocial && (
            <section id="cat-social" className="scroll-mt-32 py-12 sm:py-20 bg-cream-luxury text-[#182321]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 mb-8 sm:pb-8 sm:mb-12 border-b border-[#124E52]/14 text-start">
                  <div className="max-w-2xl">
                    <div className="font-mono text-xs sm:text-sm font-bold text-[#287A76] tracking-wide mb-2 sm:mb-3 tabular-nums">
                      {isAr ? '02 · الحملات البصرية' : '02 · Campaigns & Visuals'}
                    </div>
                    <h2 className="text-2xl sm:text-5xl font-black text-[#182321] tracking-tight mb-2 sm:mb-3">
                      {isAr ? 'تصاميم السوشيال ميديا' : 'Social Media Design'}
                    </h2>
                    <p className="text-sm sm:text-xl font-bold text-[#124E52]">
                      {isAr
                        ? 'مرئيات تمنح العلامات حضوراً لافتاً.'
                        : 'Visuals that make brands stand out.'}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#182321]/75 font-medium max-w-sm leading-relaxed">
                    {isAr
                      ? 'تصاميم وحملات ثابتة منظّمة حسب المشروع والهوية — اضغط على أي تصميم لمعاينته بدقة كاملة.'
                      : 'Static campaigns grouped thoughtfully by brand and series — click any artwork to view at full resolution.'}
                  </p>
                </div>

                <div className="space-y-10 sm:space-y-16">
                  <div>
                    <div className="flex flex-col min-[420px]:flex-row items-start min-[420px]:items-baseline justify-between gap-1.5 min-[420px]:gap-4 mb-5 sm:mb-6 text-start">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#287A76] block mb-1">
                          {isAr ? 'حملة 01 · مشروع مشترك' : 'Campaign 01 · Connected Series'}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-black text-[#182321]">
                          {isAr ? 'حملة المخبز الإيطالي — Pizzeria Artisan' : 'Artisan Pizzeria Campaign'}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-[#182321]/65 tabular-nums shrink-0">
                        {isAr ? 'تصميمان مترابطان' : '2 Campaign Pieces'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                      {pizzeriaCampaign.map((item) => (
                        <SocialDesignCard
                          key={item.id}
                          item={item}
                          isAr={isAr}
                          onOpen={setSelectedItem}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-[#124E52]/12">
                    <div className="flex flex-col min-[420px]:flex-row items-start min-[420px]:items-baseline justify-between gap-1.5 min-[420px]:gap-4 mb-5 sm:mb-6 text-start">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#287A76] block mb-1">
                          {isAr ? 'حملة 02 · مطاعم ومشروبات' : 'Campaign 02 · Culinary & Beverage'}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-black text-[#182321]">
                          {isAr ? 'حملات الأغذية والمشروبات' : 'Food & Beverage Campaigns'}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-[#182321]/65 tabular-nums shrink-0">
                        {foodBevCampaign.length} {isAr ? 'تصاميم' : 'Designs'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                      {foodBevCampaign.map((item) => (
                        <SocialDesignCard
                          key={item.id}
                          item={item}
                          isAr={isAr}
                          onOpen={setSelectedItem}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 border-t border-[#124E52]/12">
                    <div className="flex flex-col min-[420px]:flex-row items-start min-[420px]:items-baseline justify-between gap-1.5 min-[420px]:gap-4 mb-5 sm:mb-6 text-start">
                      <div>
                        <span className="text-xs font-mono font-bold text-[#287A76] block mb-1">
                          {isAr ? 'حملة 03 · الفخامة والعناية' : 'Campaign 03 · Luxury & Skincare'}
                        </span>
                        <h3 className="text-lg sm:text-2xl font-black text-[#182321]">
                          {isAr ? 'حملات العطور والعناية بالبشرة' : 'Fragrance & Skincare Campaigns'}
                        </h3>
                      </div>
                      <span className="text-xs font-bold text-[#182321]/65 tabular-nums shrink-0">
                        {luxuryBeautyCampaign.length} {isAr ? 'تصاميم' : 'Designs'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-start">
                      {luxuryBeautyCampaign.map((item) => (
                        <SocialDesignCard
                          key={item.id}
                          item={item}
                          isAr={isAr}
                          onOpen={setSelectedItem}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* CATEGORY 03 — WEBSITE DESIGN (DARK CHARCOAL CINEMA) */}
          {showWebsites && (
            <section id="cat-websites" className="scroll-mt-32 py-12 sm:py-20 bg-charcoal-cinema">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 pb-6 mb-8 sm:pb-8 sm:mb-12 border-b border-[#F5F0E6]/14 text-start">
                  <div className="max-w-2xl">
                    <div className="font-mono text-xs sm:text-sm font-bold text-[#A8CFC0] tracking-wide mb-2 sm:mb-3 tabular-nums">
                      {isAr ? '03 · التجارب الرقمية' : '03 · Digital Platforms'}
                    </div>
                    <h2 className="text-2xl sm:text-5xl font-black text-[#FCFAF6] tracking-tight mb-2 sm:mb-3">
                      {isAr ? 'تصميم المواقع الإلكترونية' : 'Website Design'}
                    </h2>
                    <p className="text-sm sm:text-xl font-bold text-[#A8CFC0]">
                      {isAr
                        ? 'تجارب رقمية مصممة لهدف واضح.'
                        : 'Digital experiences built with purpose.'}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-[#F5F0E6]/75 font-medium max-w-sm leading-relaxed">
                    {isAr
                      ? 'مواقع إلكترونية حقيقية تجمع بين جمالية التصميم وسرعة الأداء — اضغط على أي مشروع لزيارة الموقع الحي.'
                      : 'Live client and studio flagship builds — click any browser showcase or Visit Website button to open the live experience.'}
                  </p>
                </div>

                <div className="space-y-7 sm:space-y-12">
                  {PORTFOLIO_WEBSITES.map((site, index) => (
                    <WebsiteShowcaseCard
                      key={site.id}
                      site={site}
                      indexNumber={`0${index + 1}`}
                      isAr={isAr}
                      reversed={index % 2 === 1}
                      onInspect={setSelectedItem}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom Studio Commission Banner */}
      <div className="bg-petrol-cinema py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LiquidGlassCard variant="elevated" shimmer className="rounded-2xl sm:rounded-3xl p-5 sm:p-11">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 sm:gap-6">
              <div className="text-start max-w-xl">
                <h3 className="text-xl sm:text-3xl font-black text-[#FCFAF6] mb-2">
                  {isAr ? 'هل أنت مستعد لمشروعك القادم؟' : 'Ready to Build Your Brand Presence?'}
                </h3>
                <p className="text-xs sm:text-sm text-[#F5F0E6]/82 font-medium leading-relaxed">
                  {isAr
                    ? 'سواء كنت تحتاج إلى فيلم إعلاني، حملة سوشيال ميديا متكاملة، أو موقع إلكتروني خاص بعلامتك — نبدأ معك من الفكرة إلى الأثر.'
                    : 'From high-retention commercial films and social campaigns to bespoke web platforms — let’s turn your idea into lasting impact.'}
                </p>
              </div>

              <div className="grid grid-cols-1 min-[360px]:flex min-[360px]:flex-wrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
                <MagneticButton
                  type="button"
                  onClick={() =>
                    onOpenInquiry(isAr ? 'طلب مشروع متكامل' : 'Full Studio Project Inquiry')
                  }
                  className="px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-xs sm:text-sm font-black shadow-[0_0_24px_rgba(168,207,192,0.3)] transition-all cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-[#124E52]" />
                  <span>{isAr ? 'ابدأ مشروعك الآن' : 'Start a Project'}</span>
                </MagneticButton>

                <button
                  type="button"
                  onClick={onGoToCalculator}
                  className="px-5 py-3 sm:px-6 sm:py-3.5 rounded-full bg-[#FCFAF6]/[0.08] hover:bg-[#287A76]/45 text-[#FCFAF6] border border-[#F5F0E6]/18 text-xs sm:text-sm font-extrabold transition-all cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <Calculator className="w-4 h-4 text-[#A8CFC0]" />
                  <span>{isAr ? 'احسب باقتك' : 'Package Calculator'}</span>
                </button>
              </div>
            </div>
          </LiquidGlassCard>
        </div>
      </div>

      {/* Fullscreen Cinema & Artwork Lightbox */}
      {selectedItem && (
        <div
          data-lenis-prevent
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-[80] bg-[#182321]/92 backdrop-blur-xl flex items-center justify-center p-2.5 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? selectedItem.titleAr : selectedItem.titleEn}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl liquid-glass-elevated text-[#FCFAF6] rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col lg:flex-row max-h-[92dvh]"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label={isAr ? 'إغلاق' : 'Close'}
              className="absolute top-3 end-3 sm:top-3.5 sm:end-3.5 z-30 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#182321]/82 hover:bg-[#A8CFC0] text-[#FCFAF6] hover:text-[#182321] border border-[#F5F0E6]/22 flex items-center justify-center shadow-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="relative flex-1 bg-[#182321] flex items-center justify-center min-h-[220px] sm:min-h-[340px] lg:min-h-[540px] p-3 sm:p-6 overflow-hidden">
              {selectedItem.kind === 'video' ? (
                <video
                  key={selectedItem.id}
                  src={selectedItem.src}
                  controls
                  autoPlay
                  playsInline
                  loop
                  className="max-h-[45dvh] sm:max-h-[65vh] lg:max-h-[82vh] w-auto max-w-full rounded-xl shadow-2xl"
                />
              ) : (
                <img
                  key={selectedItem.id}
                  src={selectedItem.src}
                  alt={isAr ? selectedItem.titleAr : selectedItem.titleEn}
                  referrerPolicy="no-referrer"
                  className="max-h-[45dvh] sm:max-h-[65vh] lg:max-h-[82vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
                />
              )}

              <button
                type="button"
                onClick={isAr ? handleNext : handlePrev}
                aria-label={isAr ? 'التالي' : 'Previous'}
                className="absolute start-2.5 sm:start-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#182321]/82 hover:bg-[#A8CFC0] text-[#FCFAF6] hover:text-[#182321] border border-[#F5F0E6]/22 flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                {isAr ? <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>

              <button
                type="button"
                onClick={isAr ? handlePrev : handleNext}
                aria-label={isAr ? 'السابق' : 'Next'}
                className="absolute end-2.5 sm:end-3 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#182321]/82 hover:bg-[#A8CFC0] text-[#FCFAF6] hover:text-[#182321] border border-[#F5F0E6]/22 flex items-center justify-center shadow-lg transition-all hover:scale-105 cursor-pointer"
              >
                {isAr ? <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" /> : <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />}
              </button>
            </div>

            <div className="w-full lg:w-[340px] shrink-0 p-4 sm:p-6 lg:p-8 flex flex-col justify-between bg-[#124E52]/55 border-t lg:border-t-0 lg:border-s border-[#F5F0E6]/14 text-start overflow-y-auto">
              <div>
                <div className="text-xs font-extrabold text-[#A8CFC0] mb-1.5 sm:mb-2">
                  {isAr ? selectedItem.formatAr : selectedItem.formatEn}
                </div>

                <h3 className="text-lg sm:text-2xl font-black text-[#FCFAF6] leading-snug mb-1.5 sm:mb-2">
                  {isAr ? selectedItem.titleAr : selectedItem.titleEn}
                </h3>

                <div className="text-xs font-bold text-[#F5F0E6]/70 flex flex-wrap items-center gap-1.5 mb-3.5 pb-3 sm:mb-5 sm:pb-4 border-b border-[#F5F0E6]/12">
                  <span>{isAr ? selectedItem.clientAr : selectedItem.clientEn}</span>
                  <span aria-hidden="true">·</span>
                  <span>{isAr ? selectedItem.categoryAr : selectedItem.categoryEn}</span>
                </div>

                <p className="text-xs sm:text-sm text-[#F5F0E6]/85 font-medium leading-relaxed mb-4 sm:mb-6">
                  {isAr ? selectedItem.briefAr : selectedItem.briefEn}
                </p>
              </div>

              <div className="space-y-2.5 sm:space-y-3 pt-3 sm:pt-4 border-t border-[#F5F0E6]/12">
                {selectedItem.websiteUrl && (
                  <a
                    href={selectedItem.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-full bg-[#FCFAF6]/[0.09] hover:bg-[#287A76]/45 text-[#FCFAF6] border border-[#F5F0E6]/20 text-sm font-black flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{isAr ? 'زيارة الموقع' : 'VISIT WEBSITE'}</span>
                    <ExternalLink className="w-4 h-4 text-[#A8CFC0]" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => {
                    const title = isAr ? selectedItem.titleAr : selectedItem.titleEn;
                    setSelectedItem(null);
                    onOpenInquiry(
                      isAr ? `طلب عمل مشابه: ${title}` : `Similar Project Request: ${title}`
                    );
                  }}
                  className="w-full py-3.5 px-5 rounded-full bg-[#F5F0E6] hover:bg-[#FCFAF6] text-[#182321] text-sm font-black flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(168,207,192,0.3)] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#124E52]" />
                  <span>{isAr ? 'اطلب عملاً مشابهاً الآن' : 'Request Similar Work'}</span>
                </button>

                <div className="text-center text-xs font-bold text-[#F5F0E6]/70">
                  {STUDIO_CONFIG.instagramHandle} · <span dir="ltr">{STUDIO_CONFIG.phoneFormatted}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
