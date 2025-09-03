import { useRef, useState, useCallback } from 'react';
import { Box, Button } from '@mantine/core';
import { animate } from 'animejs';

export interface AnimatedFocusProps {
  centerWidthPct?: number; // 0 < value < 100
  centerHeightPct?: number; // 0 < value < 100
  ml?: number; // left margin in px (positive shifts left edge right)
  mr?: number; // right margin in px (positive shifts right edge left)
  mt?: number; // top margin in px (positive shifts top edge down)
  mb?: number; // bottom margin in px (positive shifts bottom edge up; negative extends down)
}

export const AnimatedFocus = ({ centerWidthPct = 33.333, centerHeightPct = 33.333, ml = 0, mr = 0, mt = 0, mb = 0 }: AnimatedFocusProps) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [expanded, setExpanded] = useState(false);

  // Clamp values to sane range
  const cw = Math.min(99.9, Math.max(0.1, centerWidthPct));
  const ch = Math.min(99.9, Math.max(0.1, centerHeightPct));
  const sideW = (100 - cw) / 2;
  const sideH = (100 - ch) / 2;

  const handleExpand = useCallback(() => {
    if (expanded || !containerRef.current) return;
    const el = containerRef.current;
    animate(el, {
      '--rw1': 0,
      '--rw2': 100,
      '--rw3': 0,
      '--cw1': 0,
      '--cw2': 100,
      '--cw3': 0,
      '--ml': 0,
      '--mr': 0,
      '--mt': 0,
      '--mb': 0,
      duration: 1000,
      easing: 'easeInOutQuad',
      complete: () => setExpanded(true)
    });
  }, [expanded]);

  return (
    <Box
      ref={containerRef}
      style={{
        width: '100vw',
        height: '100vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden',
        display: 'grid',
        // Percent tracks are driven by animated custom properties (--rwX / --cwX). Margins (mt/mb/ml/mr) redistribute space using calc.
        gridTemplateRows: 'calc(var(--rw1)*1% + var(--mt)*1px) calc(var(--rw2)*1% - (var(--mt)*1px + var(--mb)*1px)) calc(var(--rw3)*1% + var(--mb)*1px)',
        gridTemplateColumns: 'calc(var(--cw1)*1% + var(--ml)*1px) calc(var(--cw2)*1% - (var(--ml)*1px + var(--mr)*1px)) calc(var(--cw3)*1% + var(--mr)*1px)',
        // initial percentage custom properties
        ['--rw1' as any]: sideH,
        ['--rw2' as any]: ch,
        ['--rw3' as any]: sideH,
        ['--cw1' as any]: sideW,
        ['--cw2' as any]: cw,
        ['--cw3' as any]: sideW,
        // margin custom properties in px (can be negative)
        ['--ml' as any]: ml,
        ['--mr' as any]: mr,
        ['--mt' as any]: mt,
        ['--mb' as any]: mb
      }}
    >
      {[0, 1, 2].map(r =>
        [0, 1, 2].map(c => {
          const key = `${r}-${c}`;
          const isCenter = r === 1 && c === 1;
          return (
            <Box
              key={key}
              style={{
                gridRow: r + 1,
                gridColumn: c + 1,
                border: '1px solid #eee',
                background: isCenter ? 'transparent' : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {isCenter && !expanded && (
                <Button onClick={handleExpand} variant="outline" size="md">
                  Expand
                </Button>
              )}
            </Box>
          );
        })
      )}
    </Box>
  );
};