/* @layer tooling-scripts @kind test */
import { describe, expect, it, vi } from 'vitest';
import { anchorOf } from '../src/composites/MediaViewer/behavior/anchor-of';
import { scrollFor } from '../src/composites/MediaViewer/behavior/scroll-for';
import { useZoom } from '../src/composites/MediaViewer/behavior/useZoom';
import { wheelFactor } from '../src/composites/MediaViewer/behavior/wheel-factor';
import { mountHook } from './hook-harness.mjs';

vi.mock('react', async (importOriginal) => ({ ...(await importOriginal()), ...(await import('./hook-harness.mjs')).hooks }));

const stage = () => ({ current: { scrollLeft: 0, scrollTop: 0, clientWidth: 800, clientHeight: 400, scrollWidth: 800, scrollHeight: 400 } });

describe('K1 zoom in a viewer', { tags: ['critical'] }, () => {
  it('starts on Fit at the fit scale, and steps up to 1600% and down to Fit', () => {
    const zoom = mountHook(() => useZoom(stage(), 0.5, 'a'));
    expect(zoom.current).toMatchObject({ zoom: 'fit', scale: 0.5, canOut: false, canIn: true });
    for (const expected of [1, 2, 4, 8, 16]) {
      zoom.act((z) => z.zoomIn());
      expect(zoom.current.zoom).toBe(expected);
    }
    expect(zoom.current).toMatchObject({ scale: 16, canIn: false });
    zoom.act((z) => z.zoomIn());
    expect(zoom.current.zoom).toBe(16);
    zoom.act((z) => z.fit());
    expect(zoom.current.zoom).toBe('fit');
  });

  it('swaps Fit and actual size', () => {
    const zoom = mountHook(() => useZoom(stage(), 3.3, 'a'));
    zoom.act((z) => z.toggle());
    expect(zoom.current).toMatchObject({ zoom: 1, scale: 1 });
    zoom.act((z) => z.zoomOut());
    expect(zoom.current.zoom).toBe(1);
    zoom.act((z) => z.zoomIn());
    expect(zoom.current.zoom).toBe(2);
    zoom.act((z) => z.zoomIn());
    expect(zoom.current.zoom).toBe('fit');
    zoom.act((z) => z.toggle());
    expect(zoom.current.zoom).toBe(1);
  });

  it('keeps the middle of the view in the middle when it zooms', () => {
    const held = { zoom: null };
    const grow = () => held.zoom?.current.scale ?? 1;
    const ref = {
      current: {
        scrollLeft: 200, scrollTop: 100, clientWidth: 800, clientHeight: 400,
        get scrollWidth() { return 1600 * grow(); },
        get scrollHeight() { return 800 * grow(); },
      },
    };
    const zoom = mountHook(() => useZoom(ref, 1, 'a'));
    held.zoom = zoom;
    zoom.act((z) => z.zoomIn());
    expect(zoom.current.zoom).toBe(2);
    expect(ref.current.scrollLeft).toBe(800);
    expect(ref.current.scrollTop).toBe(400);
  });

});

describe('K1 wheel zoom in a viewer', { tags: ['critical'] }, () => {
  it('turns a wheel notch into a smooth factor, bigger for a pinch', () => {
    expect(wheelFactor(0, 0, false)).toBe(1);
    expect(wheelFactor(-100, 0, false)).toBeGreaterThan(1);
    expect(wheelFactor(100, 0, false)).toBeLessThan(1);
    expect(wheelFactor(-10, 0, true)).toBeGreaterThan(wheelFactor(-10, 0, false));
    expect(wheelFactor(-1, 1, false)).toBeCloseTo(wheelFactor(-16, 0, false));
  });

  it('keeps the point under the cursor in place', () => {
    const before = { scrollLeft: 300, scrollTop: 100, scrollWidth: 1600, scrollHeight: 800 };
    const anchor = anchorOf(before, 250, 120);
    const { left, top } = scrollFor(anchor, { width: 3200, height: 1600 });
    expect(left + 250).toBeCloseTo((300 + 250) * 2);
    expect(top + 120).toBeCloseTo((100 + 120) * 2);
  });

  it('zooms by a free factor, clamps at the ends and snaps to Fit', () => {
    const zoom = mountHook(() => useZoom(stage(), 0.5, 'a'));
    expect(zoom.current.zoomBy(0.5, 10, 10)).toBe(false);
    zoom.act((z) => z.zoomBy(1.5, 10, 10));
    expect(zoom.current).toMatchObject({ zoom: 0.75, scale: 0.75, canIn: true, canOut: true });
    zoom.act((z) => z.zoomIn());
    expect(zoom.current.zoom).toBe(1);
    zoom.act((z) => z.zoomBy(100, 10, 10));
    expect(zoom.current.zoom).toBe(16);
  });

  it('goes back to Fit for the next item', () => {
    let key = 'a';
    const zoom = mountHook(() => useZoom(stage(), 0.5, key));
    zoom.act((z) => z.zoomIn());
    key = 'b';
    zoom.rerender(() => useZoom(stage(), 0.5, key));
    expect(zoom.current.zoom).toBe('fit');
  });
});
