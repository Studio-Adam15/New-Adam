import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface LiquidGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'cream';
  tilt?: boolean;
  tiltMax?: number;
  shimmer?: boolean;
  glowColor?: string;
}

/**
 * LiquidGlassCard
 * Translucent Liquid Glass container with cursor-tracked cream & teal specular reflection,
 * optional sweeping light reflection shimmer, and smooth 3D perspective tilt on desktop.
 */
export const LiquidGlassCard: React.FC<LiquidGlassCardProps> = ({
  children,
  variant = 'default',
  tilt = false,
  tiltMax = 4.5,
  shimmer = false,
  glowColor,
  className = '',
  style,
  ...rest
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const canInteractiveRef = useRef(false);

  const defaultGlow =
    variant === 'cream'
      ? 'rgba(40, 122, 118, 0.14)'
      : 'rgba(168, 207, 192, 0.2)';
  const activeGlow = glowColor || defaultGlow;

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    canInteractiveRef.current = !isTouch && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canInteractiveRef.current || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(400px circle at ${x}px ${y}px, ${activeGlow}, transparent 65%)`;
    }

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      const rotateY = px * tiltMax;
      const rotateX = -py * tiltMax;
      cardRef.current.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(4px)`;
    }
  };

  const handleMouseLeave = () => {
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
    if (tilt && cardRef.current) {
      cardRef.current.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
  };

  const variantClass =
    variant === 'elevated'
      ? 'liquid-glass-elevated'
      : variant === 'cream'
      ? 'liquid-glass-cream'
      : 'liquid-glass';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transition: 'transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease, box-shadow 0.28s ease',
        willChange: tilt ? 'transform' : undefined,
        ...style,
      }}
      className={`${variantClass} ${shimmer ? 'liquid-glass-shimmer' : ''} overflow-hidden ${className}`}
      {...rest}
    >
      {/* Dynamic cursor-tracked specular illumination */}
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 z-0"
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  strength = 0.22,
  className = '',
  style,
  ...rest
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const enabledRef = useRef(false);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    enabledRef.current = !isTouch && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!enabledRef.current || !btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition: 'transform 0.18s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </button>
  );
};

/**
 * HeroOrbCanvas
 * Volumetric Rich Teal, Soft Mint & Warm Cream ambient lighting canvas
 * with gentle drifting light motes on a Deep Petrol & Charcoal stage.
 */
export const HeroOrbCanvas: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let rafId = 0;
    let isInView = true;
    let pointerX = width * 0.5;
    let pointerY = height * 0.42;
    let smoothX = pointerX;
    let smoothY = pointerY;

    const particleCount = isMobile ? 18 : 38;
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.2,
      r: 1 + (i % 3) * 0.6,
      tone: i % 3,
      alpha: 0.22 + Math.random() * 0.42,
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', onResize, { passive: true });
    if (!isMobile && !reduced) {
      window.addEventListener('mousemove', onPointerMove, { passive: true });
    }

    let t = 0;
    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      smoothX += (pointerX - smoothX) * 0.04;
      smoothY += (pointerY - smoothY) * 0.04;

      // Primary Rich Teal Volumetric Radial Light (#287A76)
      const tealX = width * 0.5 + Math.sin(t * 0.42) * (width * 0.08) + (smoothX - width * 0.5) * 0.08;
      const tealY = height * 0.34 + Math.cos(t * 0.32) * (height * 0.05) + (smoothY - height * 0.5) * 0.06;
      const tealGrad = ctx.createRadialGradient(tealX, tealY, 10, tealX, tealY, Math.max(width, height) * 0.52);
      tealGrad.addColorStop(0, 'rgba(40, 122, 118, 0.44)');
      tealGrad.addColorStop(0.45, 'rgba(18, 78, 82, 0.24)');
      tealGrad.addColorStop(1, 'rgba(24, 35, 33, 0)');
      ctx.fillStyle = tealGrad;
      ctx.fillRect(0, 0, width, height);

      // Secondary Soft Mint Ambient Halo (#A8CFC0)
      const mintX = width * 0.62 + Math.cos(t * 0.5) * (width * 0.11);
      const mintY = height * 0.52 + Math.sin(t * 0.38) * (height * 0.07);
      const mintGrad = ctx.createRadialGradient(mintX, mintY, 8, mintX, mintY, Math.max(width, height) * 0.38);
      mintGrad.addColorStop(0, 'rgba(168, 207, 192, 0.22)');
      mintGrad.addColorStop(0.5, 'rgba(40, 122, 118, 0.08)');
      mintGrad.addColorStop(1, 'rgba(24, 35, 33, 0)');
      ctx.fillStyle = mintGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle Warm Cream Glow Accent (#F5F0E6)
      const creamX = width * 0.34 + Math.sin(t * 0.36) * (width * 0.07);
      const creamY = height * 0.28 + Math.cos(t * 0.45) * (height * 0.05);
      const creamGrad = ctx.createRadialGradient(creamX, creamY, 4, creamX, creamY, Math.max(width, height) * 0.26);
      creamGrad.addColorStop(0, 'rgba(245, 240, 230, 0.11)');
      creamGrad.addColorStop(1, 'rgba(24, 35, 33, 0)');
      ctx.fillStyle = creamGrad;
      ctx.fillRect(0, 0, width, height);

      // Drifting Mint & Warm Cream Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.tone === 0) {
          ctx.fillStyle = `rgba(168, 207, 192, ${p.alpha})`;
        } else if (p.tone === 1) {
          ctx.fillStyle = `rgba(245, 240, 230, ${p.alpha * 0.78})`;
        } else {
          ctx.fillStyle = `rgba(40, 122, 118, ${p.alpha * 0.95})`;
        }
        ctx.fill();
      }
    };

    if (reduced) {
      drawFrame();
    } else {
      const loop = () => {
        if (isInView) {
          t += 0.011;
          drawFrame();
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
};

interface TextMaskRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const TextMaskReveal: React.FC<TextMaskRevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  return (
    <div className={`overflow-hidden py-1 -my-1 ${className}`}>
      <motion.div
        initial={{ y: '60%', opacity: 0 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
