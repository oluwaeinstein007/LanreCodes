import { create } from 'zustand';

export type ToastKind = 'success' | 'error' | 'info';
export type Toast = { id: number; kind: ToastKind; title: string; body?: string };

type UIStore = {
  paletteOpen: boolean;
  setPaletteOpen: (open: boolean) => void;
  projectId: string | null;
  openProject: (id: string) => void;
  closeProject: () => void;
  toasts: Toast[];
  toast: (t: Omit<Toast, 'id'>) => void;
  dismissToast: (id: number) => void;
};

let nextToastId = 1;

/** Ephemeral UI state shared across the page (not persisted). */
export const useUI = create<UIStore>()((set, get) => ({
  paletteOpen: false,
  setPaletteOpen: (paletteOpen) => set({ paletteOpen }),
  projectId: null,
  openProject: (projectId) => set({ projectId, paletteOpen: false }),
  closeProject: () => set({ projectId: null }),
  toasts: [],
  toast: (t) => {
    const id = nextToastId++;
    set({ toasts: [...get().toasts.slice(-2), { ...t, id }] });
    setTimeout(() => get().dismissToast(id), 4500);
  },
  dismissToast: (id) => set({ toasts: get().toasts.filter((t) => t.id !== id) }),
}));

export const EMAIL = 'slanre26@gmail.com';
export const RESUME_PDF = '/cv/Sanni_Olanrewaju_Resume.pdf';

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    useUI.getState().toast({ kind: 'success', title: 'Email copied', body: EMAIL });
  } catch {
    window.location.href = `mailto:${EMAIL}`;
  }
}
