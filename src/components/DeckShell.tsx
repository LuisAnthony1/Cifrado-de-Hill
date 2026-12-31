import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useMotionValue, useSpring } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  LayoutGrid,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { SlideDefinition } from '../types/presentation';
import { StaticModeContext } from '../hooks/useAutoCycle';

const STAGE_WIDTH = 1280;
const STAGE_HEIGHT = 720;
const MOBILE_BREAKPOINT = 768;
const SESSION_POS_KEY = 'hill-deck-position-v1';

function resolveInitialPosition(slides: SlideDefinition[]): { slideIdx: number; step: number } {
  if (typeof window === 'undefined' || slides.length === 0) {
    return { slideIdx: 0, step: 0 };
  }

  const params = new URLSearchParams(window.location.search);
  const compact = params.get('s');
  if (compact) {
    const [sPart, stPart] = compact.split('.');
    const sNum = Number.parseInt(sPart, 10);
    if (!Number.isNaN(sNum) && sNum >= 1 && sNum <= slides.length) {
      const idx = sNum - 1;
      const stNum = stPart !== undefined ? Number.parseInt(stPart, 10) : 0;
      const clampedStep =
        !Number.isNaN(stNum) && stNum >= 0 ? Math.min(stNum, slides[idx].maxStep) : 0;
      return { slideIdx: idx, step: clampedStep };
    }
  }

  const slideParam = Number.parseInt(params.get('slide') ?? '', 10);
  if (!Number.isNaN(slideParam) && slideParam >= 1 && slideParam <= slides.length) {
    const idx = slideParam - 1;
    const stepParam = Number.parseInt(params.get('step') ?? '', 10);
    const clampedStep =
      !Number.isNaN(stepParam) && stepParam >= 0 ? Math.min(stepParam, slides[idx].maxStep) : 0;
    return { slideIdx: idx, step: clampedStep };
  }

  try {
    const raw = window.sessionStorage.getItem(SESSION_POS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { slideIdx?: number; step?: number };
      if (
        typeof parsed.slideIdx === 'number' &&
        parsed.slideIdx >= 0 &&
        parsed.slideIdx < slides.length
      ) {
        const idx = Math.trunc(parsed.slideIdx);
        const st =
          typeof parsed.step === 'number' && parsed.step >= 0
            ? Math.min(Math.trunc(parsed.step), slides[idx].maxStep)
            : 0;
        return { slideIdx: idx, step: st };
      }
    }
  } catch {
    // Ignore storage access restrictions
  }

  return { slideIdx: 0, step: 0 };
}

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

export const DeckShell: React.FC<DeckShellProps> = ({ slides }) => {
  const initialPos = useMemo(() => resolveInitialPosition(slides), [slides]);
  const [slideIdx, setSlideIdx] = useState(initialPos.slideIdx);
  const [step, setStep] = useState(initialPos.step);

  const [direction, setDirection] = useState<1 | -1>(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPresenting, setIsPresenting] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [laserEnabled, setLaserEnabled] = useState(false);
  const [scale, setScale] = useState(1);
  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < MOBILE_BREAKPOINT : false,
  );
  const [mobilePresentMode, setMobilePresentMode] = useState(false);
  const [mobileZoom, setMobileZoom] = useState(1);
  const [viewportSize, setViewportSize] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : STAGE_WIDTH,
    h: typeof window !== 'undefined' ? window.innerHeight : STAGE_HEIGHT,
  }));
  const pinchStartDist = useRef<number | null>(null);
  const pinchStartZoom = useRef<number>(1);
  const isPrintMode = useMemo(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('print') === '1';
  }, []);

  useEffect(() => {
    if (!isPrintMode) return;
    document.documentElement.classList.add('print-mode-root');
    return () => {
      document.documentElement.classList.remove('print-mode-root');
    };
  }, [isPrintMode]);

  // Persist current slide & sub-step in URL (?s=...) and sessionStorage so refreshing (F5/Ctrl+R)
  // always stays on the exact active slide & step instead of resetting back to Slide 01.
  useEffect(() => {
    if (typeof window === 'undefined' || isPrintMode || isMobileView) return;

    try {
      window.sessionStorage.setItem(SESSION_POS_KEY, JSON.stringify({ slideIdx, step }));
    } catch {
      // Ignore storage access errors
    }

    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('slide');
      url.searchParams.delete('step');
      if (slideIdx === 0 && step === 0) {
        url.searchParams.delete('s');
      } else {
        url.searchParams.set('s', step > 0 ? `${slideIdx + 1}.${step}` : String(slideIdx + 1));
      }
      const nextRelative = `${url.pathname}${url.search}${url.hash}`;
      const currRelative = `${window.location.pathname}${window.location.search}${window.location.hash}`;
      if (nextRelative !== currRelative) {
        window.history.replaceState(null, '', nextRelative);
      }
    } catch {
      // Ignore history API restrictions
    }
  }, [isMobileView, isPrintMode, slideIdx, step]);

  // Touch swipe state for tablet landscape mode
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchStartTime = useRef<number>(0);

  // Laser pointer smooth spring coordinates
  const rawMouseX = useMotionValue(-100);
  const rawMouseY = useMotionValue(-100);
  const laserX = useSpring(rawMouseX, { stiffness: 420, damping: 32, mass: 0.4 });
  const laserY = useSpring(rawMouseY, { stiffness: 420, damping: 32, mass: 0.4 });

  const currentSlide = slides[slideIdx];

  const computeLayout = useCallback(() => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setIsMobileView(vw < MOBILE_BREAKPOINT);
    setViewportSize({ w: vw, h: vh });
    setScale(Math.min(vw / STAGE_WIDTH, vh / STAGE_HEIGHT));
  }, []);

  useEffect(() => {
    if (isMobileView && mobilePresentMode) {
      document.documentElement.classList.add('mobile-present-lock');
    } else {
      document.documentElement.classList.remove('mobile-present-lock');
    }
    return () => {
      document.documentElement.classList.remove('mobile-present-lock');
    };
  }, [isMobileView, mobilePresentMode]);

  useEffect(() => {
    computeLayout();
    window.addEventListener('resize', computeLayout);
    window.addEventListener('orientationchange', computeLayout);
    return () => {
      window.removeEventListener('resize', computeLayout);
      window.removeEventListener('orientationchange', computeLayout);
    };
  }, [computeLayout]);

  // Track Fullscreen API state changes (desktop)
  useEffect(() => {
    const onFsChange = () => {
      const doc = document as FullscreenDoc;
      const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);
      setIsFullscreen(active);
      if (!active) {
        setIsPresenting(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  // Desktop Fullscreen toggle (Play button at bottom-left; ESC exits fullscreen cleanly)
  const togglePresentation = useCallback(async () => {
    const doc = document as FullscreenDoc;
    const el = document.documentElement as FullscreenEl;
    const active = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    if (active || isPresenting) {
      setIsPresenting(false);
      try {
        if (doc.exitFullscreen && doc.fullscreenElement) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen && doc.webkitFullscreenElement) {
          await doc.webkitExitFullscreen();
        }
      } catch {
        // Ignore fullscreen exit errors
      }
      return;
    }

    setIsPresenting(true);
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // Fallback: stay in presenting mode
    }
  }, [isPresenting]);

  const goToSlide = useCallback(
    (targetIdx: number, initialStep = 0) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
      if (isMobileView && !mobilePresentMode) {
        const el = document.getElementById(`mobile-slide-${clamped + 1}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      setDirection(clamped >= slideIdx ? 1 : -1);
      setSlideIdx(clamped);
      setStep(Math.max(0, Math.min(slides[clamped].maxStep, initialStep)));
      setMobileZoom(1);
      setShowOverview(false);
    },
    [isMobileView, mobilePresentMode, slideIdx, slides],
  );

  const advance = useCallback(() => {
    if (showOverview || (isMobileView && !mobilePresentMode)) return;
    if (step < currentSlide.maxStep) {
      setStep((s) => s + 1);
    } else if (slideIdx < slides.length - 1) {
      setDirection(1);
      setSlideIdx((i) => i + 1);
      setStep(0);
      setMobileZoom(1);
    }
  }, [currentSlide.maxStep, isMobileView, mobilePresentMode, showOverview, slideIdx, slides.length, step]);

  const retreat = useCallback(() => {
    if (showOverview || (isMobileView && !mobilePresentMode)) return;
    if (step > 0) {
      setStep((s) => s - 1);
    } else if (slideIdx > 0) {
      const prevIdx = slideIdx - 1;
      setDirection(-1);
      setSlideIdx(prevIdx);
      setStep(slides[prevIdx].maxStep);
      setMobileZoom(1);
    }
  }, [isMobileView, mobilePresentMode, showOverview, slideIdx, slides, step]);

  const enterMobilePresentation = useCallback(async () => {
    // Detect which slide is currently closest to the top of the viewport in vertical mode
    let closestIdx = slideIdx;
    let bestDist = Number.POSITIVE_INFINITY;
    for (let i = 0; i < slides.length; i++) {
      const el = document.getElementById(`mobile-slide-${i + 1}`);
      if (!el) continue;
      const dist = Math.abs(el.getBoundingClientRect().top);
      if (dist < bestDist) {
        bestDist = dist;
        closestIdx = i;
      }
    }
    setSlideIdx(closestIdx);
    setStep(0);
    setMobileZoom(1);
    setMobilePresentMode(true);
    // Attempt Fullscreen API gracefully (works on Android; iOS Safari falls back cleanly to CSS fixed fullscreen)
    const el = document.documentElement as FullscreenEl;
    try {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // iPhone Safari / restricted browsers stay smoothly in CSS immersive presentation mode
    }
  }, [slideIdx, slides.length]);

  const exitMobilePresentation = useCallback(async () => {
    const targetSlideNumber = slideIdx + 1;
    setMobilePresentMode(false);
    setMobileZoom(1);
    const doc = document as FullscreenDoc;
    try {
      if (doc.exitFullscreen && doc.fullscreenElement) {
        await doc.exitFullscreen();
      } else if (doc.webkitExitFullscreen && doc.webkitFullscreenElement) {
        await doc.webkitExitFullscreen();
      }
    } catch {
      // Ignore fullscreen exit errors
    }
    window.setTimeout(() => {
      document.getElementById(`mobile-slide-${targetSlideNumber}`)?.scrollIntoView({
        behavior: 'auto',
        block: 'start',
      });
    }, 60);
  }, [slideIdx]);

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

  // Desktop keyboard shortcuts
  useEffect(() => {
    if (isMobileView) return;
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
  }, [advance, goToSlide, isMobileView, jumpSlide, retreat, showOverview, slides, togglePresentation]);

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (showOverview) return;
    if (window.getSelection()?.toString()) return;
    const target = e.target as HTMLElement | null;
    if (
      target?.closest(
        '[data-interactive="true"], button, input, textarea, select, a, label, [role="button"]',
      )
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = (e.clientX - rect.left) / rect.width;
    // Screen split into 4 quarters: only outer 1/4 left (prev) & outer 1/4 right (next) navigate;
    // middle 2/4 (25%–75%) intentionally ignores clicks so presenters can click freely without accidental advances.
    if (clickRatio < 0.25) {
      retreat();
    } else if (clickRatio > 0.75) {
      advance();
    }
  };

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
    const subFraction = currentSlide.maxStep > 0 ? step / (currentSlide.maxStep + 1) : 0;
    return ((slideIdx + subFraction + 0.15) / totalSlides) * 100;
  }, [currentSlide.maxStep, slideIdx, slides.length, step]);

  /* ── PRINT / PDF EXPORT MODE (?print=1): Exact 35 pages at 1280×720 with every slide completed ── */
  if (isPrintMode) {
    return (
      <StaticModeContext.Provider value={true}>
        <MotionConfig reducedMotion="always">
          <div className="print-deck">
            {slides.map((slideDef) => {
              const SlideComponent = slideDef.component;
              const printStep = slideDef.number === 27 ? 0 : slideDef.maxStep;
              return (
                <section
                  key={slideDef.id}
                  className="print-slide-page atelier-grid"
                >
                  <SlideComponent
                    step={printStep}
                    maxStep={slideDef.maxStep}
                    goToSlide={() => {}}
                    setStep={() => {}}
                  />
                  {/* Subtle slide page number in the exact bottom-right corner matching the presentation */}
                  <div className="absolute bottom-2.5 right-4 z-30 pointer-events-none">
                    <span className="tabular-math text-[11px] font-semibold text-[#64748B]/80">
                      {String(slideDef.number).padStart(2, '0')} / {slides.length}
                    </span>
                  </div>
                </section>
              );
            })}
          </div>
        </MotionConfig>
      </StaticModeContext.Provider>
    );
  }

  /* ── MOBILE PRESENTATION MODE (iPhone 15 Safari + Android): Universal 16:9 deck with pinch-to-zoom & tactile zoom buttons ── */
  if (isMobileView && mobilePresentMode) {
    const MobileSlideComp = currentSlide.component;
    const usableW = Math.max(300, viewportSize.w - 16);
    const usableH = Math.max(220, viewportSize.h - 116);
    const baseFitScale = Math.min(usableW / STAGE_WIDTH, usableH / STAGE_HEIGHT);
    const effectiveScale = baseFitScale * mobileZoom;
    const scaledW = Math.round(STAGE_WIDTH * effectiveScale);
    const scaledH = Math.round(STAGE_HEIGHT * effectiveScale);

    const onPresentTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist.current = Math.hypot(dx, dy);
        pinchStartZoom.current = mobileZoom;
        touchStartX.current = null;
        return;
      }
      if (mobileZoom <= 1.05) {
        handleTouchStart(e);
      }
    };

    const onPresentTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length === 2 && pinchStartDist.current) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = dist / pinchStartDist.current;
        const nextZoom = Math.max(1, Math.min(2.6, Math.round(pinchStartZoom.current * ratio * 20) / 20));
        setMobileZoom(nextZoom);
      }
    };

    const onPresentTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
      if (e.touches.length < 2) {
        pinchStartDist.current = null;
      }
      if (mobileZoom <= 1.05 && e.touches.length === 0) {
        handleTouchEnd(e);
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-[#F6F8FB] flex flex-col overflow-hidden select-none">
        {/* Top bar respecting iPhone Dynamic Island safe area */}
        <div
          data-interactive="true"
          style={{ paddingTop: 'max(8px, env(safe-area-inset-top))' }}
          className="px-3 pb-2 flex items-center justify-between bg-white/90 backdrop-blur-md border-b border-[#DCE3EE] shrink-0"
        >
          <button
            type="button"
            onClick={() => void exitMobilePresentation()}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#EDF2F8] text-[#0F172A] px-3 py-1.5 text-[12px] font-bold cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            Lectura
          </button>

          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] px-3 py-1.5 text-[12px] tabular-math font-bold cursor-pointer"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            {String(slideIdx + 1).padStart(2, '0')} / {slides.length}
          </button>
        </div>

        {/* Zoomable & swipeable 16:9 stage */}
        <div
          onTouchStart={onPresentTouchStart}
          onTouchMove={onPresentTouchMove}
          onTouchEnd={onPresentTouchEnd}
          className={`flex-1 min-h-0 flex ${
            mobileZoom > 1.02
              ? 'overflow-auto items-start justify-start p-2'
              : 'overflow-hidden items-center justify-center p-2'
          }`}
        >
          <div
            style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
            className="relative shrink-0 bg-[#F6F8FB] rounded-xl border border-[#DCE3EE] shadow-md overflow-hidden"
          >
            <div
              style={{
                width: `${STAGE_WIDTH}px`,
                height: `${STAGE_HEIGHT}px`,
                transform: `scale(${effectiveScale})`,
                transformOrigin: 'top left',
              }}
              className="atelier-grid overflow-hidden"
            >
              <MobileSlideComp
                step={step}
                maxStep={currentSlide.maxStep}
                goToSlide={(idx) => goToSlide(idx, 0)}
                setStep={setStep}
              />
            </div>
          </div>
        </div>

        {/* Bottom tactile zoom + prev/next bar respecting iPhone Home indicator */}
        <div
          data-interactive="true"
          style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}
          className="px-3 pt-2 bg-white/95 backdrop-blur-md border-t border-[#DCE3EE] flex items-center justify-between gap-2 shrink-0"
        >
          {/* Zoom controls */}
          <div className="flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#DCE3EE] px-1.5 py-1">
            <button
              type="button"
              onClick={() => setMobileZoom((z) => Math.max(1, Math.round((z - 0.25) * 100) / 100))}
              disabled={mobileZoom <= 1}
              aria-label="Alejar zoom"
              className="pressable w-7 h-7 rounded-full flex items-center justify-center text-[#334155] disabled:opacity-30 cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileZoom(1)}
              className="tabular-math text-[11.5px] font-bold text-[#1D4ED8] px-1.5 cursor-pointer"
            >
              {Math.round(mobileZoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setMobileZoom((z) => Math.min(2.5, Math.round((z + 0.25) * 100) / 100))}
              disabled={mobileZoom >= 2.5}
              aria-label="Acercar zoom"
              className="pressable w-7 h-7 rounded-full flex items-center justify-center text-[#334155] disabled:opacity-30 cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Step dots if any */}
          {currentSlide.maxStep > 0 && (
            <div className="flex items-center gap-1">
              {Array.from({ length: currentSlide.maxStep + 1 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 rounded-full ${
                    idx === step ? 'w-4 bg-[#1D4ED8]' : 'w-1.5 bg-[#CBD5E1]'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Prev / Next tactile buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => retreat()}
              disabled={slideIdx === 0 && step === 0}
              aria-label="Anterior"
              className="pressable h-8 px-3 rounded-full bg-[#EDF2F8] text-[#0F172A] flex items-center gap-1 text-[12px] font-bold disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => advance()}
              disabled={slideIdx === slides.length - 1 && step === currentSlide.maxStep}
              aria-label="Siguiente"
              className="pressable h-8 px-3.5 rounded-full bg-[#1D4ED8] text-white flex items-center gap-1 text-[12px] font-bold disabled:opacity-30 cursor-pointer"
            >
              <span>Sig.</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Slide overview modal reusable in mobile presentation mode */}
        {showOverview && (
          <div
            data-interactive="true"
            onClick={() => setShowOverview(false)}
            className="fixed inset-0 z-50 bg-[#0F172A]/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-h-[82dvh] bg-[#F6F8FB] border border-[#DCE3EE] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="flex items-center justify-between px-4 py-3 bg-white border-b border-[#DCE3EE]">
                <h2 className="font-display text-[15px] font-bold text-[#0F172A]">
                  35 Diapositivas · Cifrado de Hill
                </h2>
                <button
                  type="button"
                  onClick={() => setShowOverview(false)}
                  aria-label="Cerrar índice"
                  className="pressable w-7 h-7 rounded-full bg-[#EDF2F8] text-[#334155] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-3 overflow-y-auto grid grid-cols-2 gap-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx, 0)}
                    className={`pressable text-left rounded-xl p-2.5 border cursor-pointer ${
                      idx === slideIdx
                        ? 'bg-[#EFF6FF] border-[#1D4ED8]'
                        : 'bg-white border-[#DCE3EE]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="tabular-math text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#1D4ED8] text-white">
                        {String(s.number).padStart(2, '0')}
                      </span>
                      <span className="text-[10px] text-[#64748B] truncate">{s.sectionLabel}</span>
                    </div>
                    <p className="mt-1.5 text-[11.5px] font-semibold text-[#0F172A] leading-snug line-clamp-2">
                      {s.shortTitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ── MOBILE VERTICAL READING MODE (<768px): Native scroll + native pinch-to-zoom + floating Presentación trigger ── */
  if (isMobileView) {
    return (
      <StaticModeContext.Provider value={true}>
        <MotionConfig reducedMotion="always">
          <div className="mobile-deck">
            {slides.map((slideDef) => {
              const SlideComponent = slideDef.component;
              return (
                <section
                  key={slideDef.id}
                  id={`mobile-slide-${slideDef.number}`}
                  className="mobile-slide-section relative"
                >
                  <SlideComponent
                    step={slideDef.maxStep}
                    maxStep={slideDef.maxStep}
                    goToSlide={(idx) => goToSlide(idx, slides[idx]?.maxStep ?? 0)}
                    setStep={() => {}}
                  />
                  <div className="mt-2 flex justify-end">
                    <span className="tabular-math text-[11px] font-semibold text-[#64748B]/80">
                      {String(slideDef.number).padStart(2, '0')} / {slides.length}
                    </span>
                  </div>
                </section>
              );
            })}
          </div>

          {/* Universal mobile presentation launcher (works on iPhone 15 Safari + Android + all phones, with zoom!) */}
          <div
            data-interactive="true"
            style={{ bottom: 'max(14px, env(safe-area-inset-bottom))' }}
            className="fixed left-3.5 z-40"
          >
            <button
              type="button"
              onClick={() => void enterMobilePresentation()}
              aria-label="Iniciar modo presentación con zoom"
              className="pressable h-10 pl-3.5 pr-4 rounded-full inline-flex items-center gap-2 shadow-lg border bg-[#1D4ED8] border-[#1E40AF] text-white cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              <span className="text-[13px] font-bold leading-none">Empezar</span>
            </button>
          </div>
        </MotionConfig>
      </StaticModeContext.Provider>
    );
  }

  /* ── DESKTOP / PROJECTOR MODE (>=768px): Fixed 16:9 presentation stage, Play button at bottom-left ── */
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
      {/* Single capsule "Empezar" fullscreen trigger at BOTTOM-LEFT corner (disappears in fullscreen; ESC exits cleanly) */}
      {!isPresenting && !isFullscreen && (
        <div data-interactive="true" className="fixed bottom-3 left-3.5 z-40">
          <button
            type="button"
            onClick={() => void togglePresentation()}
            title="Empezar presentación en pantalla completa (F)"
            aria-label="Empezar presentación en pantalla completa"
            className="pressable h-9 pl-3 pr-4 rounded-full inline-flex items-center gap-2 shadow-md border bg-[#1D4ED8] border-[#1E40AF] text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current shrink-0" strokeWidth={2} />
            <span className="text-[13px] font-bold tracking-[-0.01em] leading-none">Empezar</span>
          </button>
        </div>
      )}

      {/* Whisper-quiet bottom-right presenter micro-controls */}
      <div
        data-interactive="true"
        className={`fixed bottom-3 right-3.5 z-40 flex items-center gap-1 rounded-full px-1.5 py-1 bg-white/85 backdrop-blur-md border border-[#DCE3EE] shadow-xs transition-opacity duration-200 ${
          isPresenting || isFullscreen ? 'opacity-25 hover:opacity-100' : 'opacity-75 hover:opacity-100'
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

      {/* Fixed 16:9 proportional stage — guarantees zero scroll and zero overflow */}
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
              transform: direction === 1 ? 'translateX(18px)' : 'translateX(-18px)',
            }}
            animate={{
              opacity: 1,
              transform: 'translateX(0px)',
            }}
            exit={{
              opacity: 0,
              transform: direction === 1 ? 'translateX(-14px)' : 'translateX(14px)',
            }}
            transition={{
              duration: 0.2,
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

      {/* Slide overview modal (G or bottom-right map pill) */}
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
                    Haz clic en cualquier pantalla para saltar · ← → Espacio · F pantalla completa · L láser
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
