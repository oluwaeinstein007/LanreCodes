import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const FONT_SIZES = [
  { label: 'S', value: '14px' },
  { label: 'M', value: '16px' },
  { label: 'L', value: '18px' },
] as const;

type FontSizeStore = {
  fontSize: string;
  setFontSize: (size: string) => void;
};

export const useFontSize = create<FontSizeStore>()(
  persist(
    (set) => ({
      fontSize: '16px',
      setFontSize: (fontSize) => set({ fontSize }),
    }),
    { name: 'font-size' }
  )
);
