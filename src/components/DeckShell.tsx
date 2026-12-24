import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  LayoutGrid,
  Play,
  RotateCw,
  X,
} from 'lucide-react';
import { SlideDefinition } from '../types/presentation';

const STAGE_WIDTH = 1280;
const STAGE_HEIGHT = 720;

interface DeckShellProps {
  slides: SlideDefinition[];
}

type FullscreenDoc = Document & {
  webkitFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
};

type FullscreenEl = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
};

function isMobileOrTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
  );
}

export const DeckShell: React.FC<DeckShellProps> = ({ slides }) => {
  const [slideIdx, setSlideIdx] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const params = new URLSearchParams(window.location.search);
    const compact = params.get('s');
    if (compact) {
      const [sPart] = compact.split('.');
      const sNum = Number.parseInt(sPart, 10);
      if (!Number.isNaN(sNum) && sNum >= 1 && sNum <= slides.length) return sNum - 1;
    }
    const s = Number.parseInt(params.get('slide') ?? '', 10);
    if (!Number.isNaN(s) && s >= 1 && s <= slides.length) return s - 1;
    return 0;
  });
  const [step, setStep] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const params = new URLSearchParams(window.location.search);
    const compact = params.get('s');
    if (compact && compact.includes('.')) {
      const [, stPart] = compact.split('.');
      const stNum = Number.parseInt(stPart, 10);
      if (!Number.isNaN(stNum) && stNum >= 0) return stNum;
    }
    const st = Number.parseInt(params.get('step') ?? '', 10);
    return !Number.isNaN(st) && st >= 0 ? st : 0;
  });
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [scale, setScale] = useState(1);
  const [isPortraitNarrow, setIsPortraitNarrow] = useState(false);
  const [allowPortraitView, setAllowPortraitView] = useState(false);
  const [dismissedRotateHint, setDismissedRotateHint] = useState(false);

  // Touch swipe state (momentum-based per Emil Design Eng)
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);

  // Laser pointer smooth spring coordinates
  const rawMouseX = useMotionValue(-100);
  const rawMouseY = useMotionValue(-100);
  const laserX = useSpring(rawMouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const laserY = useSpring(rawMouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  const currentSlide = slides[slideIdx];

  // Viewport scale calculation — exact 16:9 proportional fit with zero scrollbars ever
  const computeLayout = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const nextScale = Math.min(vw / STAGE_WIDTH, vh / STAGE_HEIGHT);
    setScale(nextScale);

    const portrait = vh > vw && vw < 768;
    setIsPortraitNarrow(portrait);
    if (!portrait) {
      setDismissedRotateHint(false);
      setAllowPortraitView(false);
    }
  }, []);

  useEffect(() => {
    computeLayout();
    window.addEventListener('resize', computeLayout);
    window.addEventListener('orientationchange', computeLayout);
    return () => {
      window.removeEventListener('resize', computeLayout);
      window.removeEventListener('orientationchange', computeLayout);
    };
  }, [computeLayout]);

  // Track Fullscreen API state changes
  useEffect(() => {
    const onFsChange = () => {
      const doc = document as FullscreenDoc;
      const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(active);
      if (!active) {
        setIsPresenting(false);
        try {
          const orientation = screen.orientation as ScreenOrientation & { unlock?: () => void };
          orientation?.unlock?.();
        } catch {
          // Ignore unsupported unlock
        }
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  // Start / Stop fullscreen presentation (+ automatic landscape lock on mobile Android)
  const togglePresentation = useCallback(async () => {
    const doc = document as FullscreenDoc;
    const el = document.documentElement as FullscreenEl;
    const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    if (active || isPresenting) {
      setIsPresenting(false);
      setDismissedRotateHint(false);
      try {
        if (doc.exitFullscreen && doc.fullscreenElement) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen && doc.webkitFullscreenElement) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore fullscreen exit errors
      }
      try {
        const orientation = screen.orientation as ScreenOrientation & { unlock?: () => void };
        orientation?.unlock?.();
      } catch {
        // Ignore unsupported unlock
      }
      return;
    }

    setIsPresenting(true);
    setDismissedRotateHint(false);

    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // iOS Safari does not allow Fullscreen API on non-video elements; keep presenting mode active
    }

    // Attempt automatic rotation to landscape on mobile devices
    if (isMobileOrTouchDevice()) {
      try {
        const orientation = screen.orientation as ScreenOrientation & {
          lock?: (mode: string) => Promise<void>;
        };
        if (orientation?.lock) {
          await orientation.lock('landscape');
        }
      } catch {
        // Fallback: if portrait on iOS/unsupported browser, the rotate prompt guides the user cleanly
      }
    }
  }, [isPresenting]);

  const goToSlide = useCallback(
    (targetIdx: number, initialStep = 0) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
      setDirection(clamped >= slideIdx ? 1 : -1);
      setSlideIdx(clamped);
      setStep(Math.max(0, Math.min(slides[clamped].maxStep, initialStep)));
      setShowOverview(false);
    },
    [slideIdx, slides],
  );

  const advance = useCallback(() => {
    if (showOverview) return;
    if (step < currentSlide.maxStep) {
      setStep((s) => s + 1);
    } else if (slideIdx < slides.length - 1) {
      setDirection(1);
      setSlideIdx((i) => i + 1);
      setStep(0);
    }
  }, [currentSlide.maxStep, showOverview, slideIdx, slides.length, step]);

  const retreat = useCallback(() => {
    if (showOverview) return;
    if (step > 0) {
      setStep((s) => s - 1);
    } else if (slideIdx > 0) {
      const prevIdx = slideIdx - 1;
      setDirection(-1);
      setSlideIdx(prevIdx);
      setStep(slides[prevIdx].maxStep);
    }
  }, [showOverview, slideIdx, slides, step]);

  const jumpSlide = useCallback(
    (delta: 1 | -1) => {
      const next = slideIdx + delta;
      if (next >= 0 && next < slides.length) {
        setDirection(delta);
        setSlideIdx(next);
        setStep(0);
      }
    },
    [slideIdx, slides.length],
  );

  // Keyboard navigation (instant response, no sluggish keyboard animation)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'Escape') {
        if (showOverview) {
          e.preventDefault();
          setShowOverview(false);
        }
        return;
      }

      if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        setShowOverview((v) => !v);
        return;
      }

      if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        void togglePresentation();
        return;
      }

      if (e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setLaserEnabled((v) => !v);
        return;
      }

      if (showOverview) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (e.shiftKey && e.key === 'ArrowRight') {
          jumpSlide(1);
        } else {
          advance();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        if (e.shiftKey && e.key === 'ArrowLeft') {
          jumpSlide(-1);
        } else {
          retreat();
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        goToSlide(0, 0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goToSlide(slides.length - 1, slides[slides.length - 1].maxStep);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [advance, goToSlide, jumpSlide, retreat, showOverview, slides, togglePresentation]);

  // Click on stage advances (protecting interactive widgets inside slides)
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (showOverview) return;
    const target = e.target as HTMLElement | null;
    if (
      target?.closest(
        '[data-interactive="true"], button, input, textarea, select, a, label, [role="button"]',
      )
    ) {
      return;
    }
    // Clicking the far left 12% of screen goes back; rest advances like PowerPoint/Keynote
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    if (clickRatio < 0.12) {
      retreat();
    } else {
      advance();
    }
  };

  // Touch swipe handlers (with velocity check)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('[data-interactive="true"], input, textarea, select')) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    const elapsed = Math.max(1, Date.now() - touchStartTime.current);
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > Math.abs(dy) * 1.3) {
      const velocity = Math.abs(dx) / elapsed;
      if (Math.abs(dx) >= 48 || velocity > 0.15) {
        if (dx < 0) advance();
        else retreat();
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!laserEnabled) return;
    rawMouseX.set(e.clientX);
    rawMouseY.set(e.clientY);
  };

  const progressPct = useMemo(() => {
    const totalSlides = slides.length;
    const subFraction =
      currentSlide.maxStep > 0 ? step / (currentSlide.maxStep + 1) : 0;
    return ((slideIdx + subFraction + 0.15) / totalSlides) * 100;
  }, [currentSlide.maxStep, slideIdx, slides.length, step]);

  const ActiveSlideComponent = currentSlide.component;

  return (
    <div
      onClick={handleStageClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseMove={handleMouseMove}
      className={`relative w-screen h-[100dvh] overflow-hidden atelier-grid flex items-center justify-center ${
        laserEnabled ? 'cursor-none' : 'cursor-default'
      }`}
    >
      {/* Minimal icon-only PLAY trigger at the top edge ONLY before entering fullscreen (ESC exits fullscreen cleanly) */}
      {!isPresenting && !isFullscreen && (
        <div
          data-interactive="true"
          className="fixed top-3 left-1/2 -translate-x-1/2 z-40"
        >
          <button
            type="button"
            onClick={() => void togglePresentation()}
            title="Iniciar presentación en pantalla completa (F)"
            aria-label="Iniciar presentación en pantalla completa"
            className="pressable w-8 h-8 rounded-full flex items-center justify-center shadow-md border bg-[#1D4ED8] border-[#1E40AF] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 translate-x-[0.5px] fill-current" strokeWidth={2} />
          </button>
        </div>
      )}

      {/* Whisper-quiet bottom-right presenter micro-controls (hidden while portrait launch cover is active) */}
      {!(isPortraitNarrow && !allowPortraitView && !isPresenting) && (
      <div
        data-interactive="true"
        className={`fixed bottom-3 right-3.5 z-40 flex items-center gap-1 rounded-full px-1.5 py-1 bg-white/85 backdrop-blur-md border border-[#DCE3EE] shadow-xs transition-opacity duration-200 ${
          isPresenting || isFullscreen ? 'opacity-25 hover:opacity-100' : 'opacity-70 hover:opacity-100'
        }`}
      >
        <button
          type="button"
          onClick={() => retreat()}
          disabled={slideIdx === 0 && step === 0}
          title="Anterior (←)"
          aria-label="Anterior"
          className="pressable w-6 h-6 rounded-full flex items-center justify-center text-[#475569] hover:bg-[#EDF2F8] hover:text-[#0F172A] disabled:opacity-30 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={() => setShowOverview(true)}
          title="Mapa de las 35 diapositivas (G)"
          aria-label="Mapa de diapositivas"
          className="pressable h-6 px-2 rounded-full flex items-center gap-1 text-[11px] tabular-math font-semibold text-[#334155] hover:bg-[#EDF2F8] cursor-pointer"
        >
          <LayoutGrid className="w-3 h-3 text-[#1D4ED8]" />
          <span>
            {String(slideIdx + 1).padStart(2, '0')}/{slides.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => advance()}
          disabled={slideIdx === slides.length - 1 && step === currentSlide.maxStep}
          title="Siguiente (→)"
          aria-label="Siguiente"
          className="pressable w-6 h-6 rounded-full flex items-center justify-center text-[#475569] hover:bg-[#EDF2F8] hover:text-[#0F172A] disabled:opacity-30 cursor-pointer"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <span className="w-[1px] h-3.5 bg-[#DCE3EE] mx-0.5" />

        <button
          type="button"
          onClick={() => setLaserEnabled((v) => !v)}
          title="Puntero láser (L)"
          aria-label="Puntero láser"
          className={`pressable w-6 h-6 rounded-full flex items-center justify-center cursor-pointer ${
            laserEnabled
              ? 'bg-[#FFE4E6] text-[#BE123C]'
              : 'text-[#64748B] hover:bg-[#EDF2F8] hover:text-[#0F172A]'
          }`}
        >
          <Crosshair className="w-3 h-3" />
        </button>
      </div>
      )}

      {/* Dedicated legible Portrait Mobile Cover (eliminates tiny 30% scaled desktop preview on phones) */}
      {isPortraitNarrow && !allowPortraitView && !isPresenting && (
        <div
          data-interactive="true"
          className="fixed inset-0 z-35 bg-[#F6F8FB] flex flex-col justify-between px-6 pt-16 pb-8 select-none"
        >
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/logo-unsaac.png"
                alt="Escudo UNSAAC"
                className="h-12 w-auto object-contain"
              />
              <img
                src="/assets/logo-informatica.jpg"
                alt="Logo Ingeniería Informática y de Sistemas UNSAAC"
                className="h-11 w-11 rounded-xl object-cover border border-[#DCE3EE]"
              />
              <span className="text-xs font-bold text-[#334155] leading-tight">
                UNSAAC · Ingeniería Informática y de Sistemas
              </span>
            </div>
            <h1 className="font-display text-[36px] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0F172A]">
              Cifrado de Hill en{' '}
              <span className="text-[#1D4ED8] inline-flex items-baseline">
                <span>ℤ</span>
                <sub className="text-[0.52em] font-extrabold -bottom-[0.14em] ml-[2px] relative tabular-math">
                  27
                </sub>
              </span>
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-[#334155]">
              Implementación Matricial para la Protección de Credenciales en Sistemas de
              Información · <strong>UNSAAC 2026-II</strong>
            </p>

            {/* Clean mobile-native mathematical preview */}
            <div className="mt-6 surface-elevated rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-[#475569]">
                <span>35 diapositivas interactivas</span>
                <span className="tabular-math font-bold text-[#047857]">det(K) = 8 · mod 27</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[#F6F8FB] border border-[#DCE3EE] px-4 py-3 tabular-math text-sm font-bold">
                <span className="text-[#047857]">PIN «RED»</span>
                <span className="text-[#1D4ED8]">× K</span>
                <span className="text-[#B45309]">«XBL»</span>
                <span className="text-[#5B21B6]">× K⁻¹</span>
                <span className="text-[#047857]">«RED»</span>
              </div>
              <p className="text-xs text-[#64748B] leading-snug">
                Luis A. Mamani · Pier A. Ninantay · Sadhu J. Gonza · Fabrissio J. Chaman
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => void togglePresentation()}
              className="pressable w-full rounded-full bg-[#1D4ED8] text-white py-3.5 px-5 text-sm font-bold inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Iniciar Presentación en Horizontal
            </button>
            <p className="text-center text-xs text-[#64748B]">
              En Android gira automáticamente a pantalla completa; en iOS rota tu teléfono.
            </p>
            <button
              type="button"
              onClick={() => setAllowPortraitView(true)}
              className="pressable w-full py-2 text-xs font-semibold text-[#475569] underline underline-offset-4 cursor-pointer"
            >
              Explorar vista previa en vertical
            </button>
          </div>
        </div>
      )}

      {/* Fixed 16:9 proportional stage — guarantees zero scroll and zero overflow at every resolution */}
      <div
        style={{
          width: `${STAGE_WIDTH}px`,
          height: `${STAGE_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
        className="relative shrink-0 overflow-hidden"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentSlide.id}
            custom={direction}
            initial={{
              opacity: 0,
              transform: direction === 1 ? 'translateX(28px) scale(0.99)' : 'translateX(-28px) scale(0.99)',
            }}
            animate={{
              opacity: 1,
              transform: 'translateX(0px) scale(1)',
            }}
            exit={{
              opacity: 0,
              transform: direction === 1 ? 'translateX(-22px) scale(0.99)' : 'translateX(22px) scale(0.99)',
            }}
            transition={{
              duration: 0.24,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="w-full h-full"
          >
            <ActiveSlideComponent
              step={step}
              maxStep={currentSlide.maxStep}
              goToSlide={(idx) => goToSlide(idx, 0)}
              setStep={setStep}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom hairline progress bar + internal sub-step pips */}
      <div className="fixed bottom-0 left-0 right-0 z-30 pointer-events-none">
        {currentSlide.maxStep > 0 && (
          <div className="flex items-center justify-center gap-1.5 pb-2">
            {Array.from({ length: currentSlide.maxStep + 1 }).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-200 ${
                  idx === step
                    ? 'w-6 bg-[#1D4ED8]'
                    : idx < step
                      ? 'w-1.5 bg-[#93C5FD]'
                      : 'w-1.5 bg-[#CBD5E1]'
                }`}
              />
            ))}
          </div>
        )}
        <div className="w-full h-[3px] bg-[#E2E8F0]">
          <div
            className="h-full bg-[#1D4ED8] transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(2, progressPct))}%` }}
          />
        </div>
      </div>

      {/* Mobile portrait guidance overlay (graceful fallback when iOS/Safari blocks screen.orientation.lock) */}
      <AnimatePresence>
        {isPresenting && isPortraitNarrow && !dismissedRotateHint && (
          <motion.div
            data-interactive="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#F6F8FB]/96 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center"
          >
            <motion.div
              animate={{ rotate: [0, -90, -90, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center mb-5 shadow-sm"
            >
              <RotateCw className="w-8 h-8" />
            </motion.div>
            <h2 className="font-display text-2xl font-bold text-[#0F172A]">
              Gira tu dispositivo a horizontal
            </h2>
            <p className="mt-2.5 text-sm text-[#475569] max-w-xs leading-relaxed">
              Esta presentación está diseñada en formato panorámico 16:9. En Android gira
              automáticamente; en iOS rota tu teléfono para aprovechar toda la pantalla.
            </p>
            <button
              type="button"
              onClick={() => setDismissedRotateHint(true)}
              className="pressable mt-6 px-5 py-2.5 rounded-full bg-[#1D4ED8] text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              Continuar en vertical
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide overview modal (G or top map pill) */}
      <AnimatePresence>
        {showOverview && (
          <motion.div
            data-interactive="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setShowOverview(false)}
            className="fixed inset-0 z-50 bg-[#0F172A]/45 backdrop-blur-xs flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ opacity: 0, transform: 'scale(0.96)' }}
              animate={{ opacity: 1, transform: 'scale(1)' }}
              exit={{ opacity: 0, transform: 'scale(0.96)' }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl max-h-[84dvh] bg-[#F6F8FB] border border-[#DCE3EE] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#DCE3EE]">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">
                    Índice de las 35 Diapositivas · Cifrado de Hill en ℤ₂₇
                  </h2>
                  <p className="text-xs text-[#64748B]">
                    Haz clic en cualquier pantalla para saltar directamente · Atajos: ← → Espacio · F pantalla completa · L láser
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  aria-label="Cerrar índice"
                  className="pressable w-8 h-8 rounded-full bg-[#EDF2F8] text-[#334155] flex items-center justify-center hover:bg-[#DCE3EE] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 overflow-y-auto thin-scroll grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {slides.map((s, idx) => {
                  const active = idx === slideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => goToSlide(idx, 0)}
                      className={`pressable text-left rounded-2xl p-3.5 border transition-all cursor-pointer flex flex-col justify-between min-h-[96px] ${
                        active
                          ? 'bg-[#EFF6FF] border-[#1D4ED8] ring-2 ring-[#1D4ED8]/20'
                          : 'bg-white border-[#DCE3EE] hover:border-[#93C5FD]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`tabular-math text-xs font-bold px-2 py-0.5 rounded-md ${
                            active
                              ? 'bg-[#1D4ED8] text-white'
                              : s.isInteractive
                                ? 'bg-[#D1FAE5] text-[#047857]'
                                : 'bg-[#EDF2F8] text-[#475569]'
                          }`}
                        >
                          {String(s.number).padStart(2, '0')}
                        </span>
                        <span className="text-[10px] font-medium text-[#64748B] truncate">
                          {s.sectionLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-xs font-semibold text-[#0F172A] leading-snug line-clamp-2">
                        {s.shortTitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Virtual Crimson Laser Pointer */}
      {laserEnabled && (
        <motion.div
          style={{
            x: laserX,
            y: laserY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          className="fixed top-0 left-0 z-50 pointer-events-none"
        >
          <div className="w-4 h-4 rounded-full bg-[#E11D48] ring-4 ring-[#E11D48]/30 shadow-[0_0_16px_rgba(225,29,72,0.75)]" />
        </motion.div>
      )}
    </div>
  );
};
