'use client';

import { useEffect } from 'react';
import { useAccentColor, applyAccentColor } from '@/lib/useAccentColor';
import { useReduceMotionStore } from '@/lib/useReduceMotion';
import { useFontSize } from '@/lib/useFontSize';

/**
 * Keeps persisted preferences (accent, font size, reduce motion) applied to <html>.
 * The inline script in the root layout applies them before first paint; this keeps them in sync after.
 */
export default function PreferenceSync() {
  const { accent } = useAccentColor();
  const { reduceMotion } = useReduceMotionStore();
  const { fontSize } = useFontSize();

  useEffect(() => {
    applyAccentColor(accent.value);
  }, [accent.value]);

  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.style.setProperty('--base-font-size', fontSize);
  }, [fontSize]);

  return null;
}
