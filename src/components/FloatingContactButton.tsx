import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Language } from '../types';
import { STUDIO_CONFIG } from '../data/brandingData';

interface FloatingContactButtonProps {
  lang: Language;
}

export const FloatingContactButton: React.FC<FloatingContactButtonProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  const defaultMessage = encodeURIComponent(
    isAr
      ? 'مرحباً ستوديو آدم، أود الاستفسار عن خدمات التصميم والهوية البصرية'
      : 'Hello Studio Adam, I would like to inquire about your design and branding services'
  );

  const whatsappDirectUrl = `${STUDIO_CONFIG.whatsappUrl}?text=${defaultMessage}`;

  return (
    <div
      className={`fixed z-50 pointer-events-none ${isAr ? 'left-3 sm:left-5' : 'right-3 sm:right-5'}`}
      style={{
        bottom: 'max(0.875rem, env(safe-area-inset-bottom, 0px))',
      }}
      aria-label={isAr ? 'زر التواصل السريع عبر واتساب' : 'Quick WhatsApp Contact Button'}
    >
      <a
        href={whatsappDirectUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 py-2 sm:px-4 sm:py-2.5 min-h-[40px] rounded-full liquid-glass-notify liquid-glass-shimmer text-[#FCFAF6] hover:border-[#A8CFC0]/75 shadow-[0_10px_28px_-8px_rgba(18,78,82,0.55)] hover:scale-[1.03] active:scale-95 transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8CFC0]"
        title={isAr ? 'تواصل معنا عبر واتساب' : 'Contact Us on WhatsApp'}
      >
        <span className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
          <MessageCircle className="w-3 h-3 fill-white text-white" />
        </span>
        <span className="text-[11px] sm:text-xs font-extrabold tracking-tight select-none whitespace-nowrap">
          {isAr ? (
            <>
              <span className="min-[400px]:hidden">واتساب</span>
              <span className="hidden min-[400px]:inline">واتساب مباشر</span>
            </>
          ) : (
            'WhatsApp'
          )}
        </span>
      </a>
    </div>
  );
};
