'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/** True on Apple platforms. Server renders false, then the client corrects it without a hydration mismatch. */
export function useIsMac() {
  return useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent),
    () => false
  );
}

/** "⌘" on Apple platforms, "Ctrl" elsewhere. */
export default function ModKey() {
  return <>{useIsMac() ? '⌘' : 'Ctrl'}</>;
}
