'use client';

import dynamic from 'next/dynamic';

const StackGame = dynamic(() => import('./StackGame'), {
  ssr: false,
  loading: () => (
    <div className="h-[440px] sm:h-[520px] rounded-3xl flex items-center justify-center" style={{ background: 'var(--surface-2)' }}>
      <div className="w-10 h-10 border-2 border-current border-t-transparent rounded-full animate-spin accent-text" />
    </div>
  ),
});

export default function StackGameClient() {
  return <StackGame />;
}
