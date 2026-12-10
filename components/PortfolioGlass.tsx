'use client';

import { lazy, Suspense, useEffect, useState } from 'react';

const Layer = lazy(() => import('./liquid-glass/glass-layer'));
const clear = {
  bendMode: 'bezel', bendDepth: 0.48, refraction: 1.65, rimShine: 0.8,
  borderAlpha: 0.2, saturation: 1.16, dispersion: 0.23, cursorLight: false,
  tintColor: '#f6f9ff', dark: { tint: 0.84, tintColor: '#151821', borderAlpha: 0.32 },
} as const;

export default function PortfolioGlass({ passive = false }: { passive?: boolean }) {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fallback = matchMedia('(prefers-reduced-motion: reduce), (prefers-contrast: more), (forced-colors: active)');
    const update = () => setEnabled(!fallback.matches);
    update();
    fallback.addEventListener('change', update);
    return () => fallback.removeEventListener('change', update);
  }, []);
  if (!enabled) return null;
  return (
    <Suspense fallback={null}>
      <Layer material="clear" tint={0.82} blur={4} optics={clear} swell={!passive} pull={false} />
    </Suspense>
  );
}
