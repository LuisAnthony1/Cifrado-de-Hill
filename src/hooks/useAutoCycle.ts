import React, { useContext, useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * True when rendering the continuous static vertical mobile deck (<768px),
 * so background GIF-like animation loops stay settled and zero intervals run.
 */
export const StaticModeContext = React.createContext<boolean>(false);

export function useStaticMode(): boolean {
  return useContext(StaticModeContext);
}

/**
 * Automatic GIF-like looping cycle for illustrative animations on desktop.
 * - Never advances slides on its own.
 * - Pauses automatically if the presenter clicks a specific control/step manually,
 *   and offers `resumeAuto()` to return to continuous motion.
 * - Stays static on mobile continuous mode or prefers-reduced-motion.
 */
export function useAutoCycle(
  length: number,
  intervalMs = 1400,
  initialIndex = 0,
  pausedExternally = false,
) {
  const isStaticMode = useStaticMode();
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(initialIndex);
  const [isManual, setIsManual] = useState(false);

  const disabled = isStaticMode || Boolean(prefersReduced) || pausedExternally;

  useEffect(() => {
    if (disabled || isManual || length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [disabled, intervalMs, isManual, length]);

  const selectManual = (nextIdx: number) => {
    setIndex(((nextIdx % length) + length) % length);
    setIsManual(true);
  };

  const resumeAuto = () => {
    setIsManual(false);
  };

  return {
    index: disabled ? initialIndex : index,
    isAuto: !isManual && !disabled,
    selectManual,
    resumeAuto,
  };
}
