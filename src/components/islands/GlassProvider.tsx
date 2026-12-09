import type { ReactNode } from 'react';
import { GlassStyles } from '../liquid-glass/glass-layer';

/**
 * Renders the LiquidGlass stylesheet exactly once per page.
 * React 19 dedupes it if several islands render it.
 */
export function GlassProvider({ children }: { children?: ReactNode }) {
  return (
    <>
      <GlassStyles />
      {children}
    </>
  );
}
