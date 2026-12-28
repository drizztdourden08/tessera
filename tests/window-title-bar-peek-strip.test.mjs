/* @layer tooling-scripts @kind test */
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePeek } from '../src/composites/WindowTitleBar/behavior/usePeek';
import { PEEK_HIDE_MS, PEEK_HINT_IDLE_MS } from '../src/composites/WindowTitleBar/WindowTitleBar.constants';
import { mountHook } from './hook-harness.mjs';

vi.mock('react', async (importOriginal) => ({ ...(await importOriginal()), ...(await import('./hook-harness.mjs')).hooks }));

const CSS = readFileSync(new URL('../src/composites/WindowTitleBar/sub-components/TitleBarPeekStrip.css', import.meta.url), 'utf8');

const FAR = 400;
const outside = {};

const setup = (follow = true) => {
  const listeners = {};
  const view = {
    addEventListener: (type, listener) => { listeners[type] = listener; },
    removeEventListener: (type) => { delete listeners[type]; },
  };
  const bar = {
    ownerDocument: { defaultView: view },
    parentElement: { getBoundingClientRect: () => ({ top: 0 }) },
    contains: (node) => node === bar,
  };
  const ref = { current: bar };
  const peek = mountHook(() => usePeek(true, ref, follow));
  const move = (clientY) => peek.act(() => listeners.mousemove?.({ target: outside, clientY }));
  const wait = (ms) => {
    vi.advanceTimersByTime(ms);
    peek.act(() => undefined);
  };
  return { peek, move, wait };
};

describe('K1 the concealed bar hints with a strip', { tags: ['critical'] }, () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('shows the strip on a move anywhere, without the full bar, and fades it after an idle', () => {
    const rig = setup();
    rig.move(FAR);
    expect(rig.peek.current.hinting).toBe(true);
    expect(rig.peek.current.peeking).toBe(false);
    rig.wait(PEEK_HINT_IDLE_MS - 1);
    expect(rig.peek.current.hinting).toBe(true);
    rig.wait(1);
    expect(rig.peek.current.hinting).toBe(false);
  });

  it('shows no strip when the app drives the peek', () => {
    const rig = setup(false);
    rig.move(FAR);
    expect(rig.peek.current.hinting).toBe(false);
  });

  it('keeps the full bar one second after the pointer leaves', () => {
    expect(PEEK_HIDE_MS).toBe(1000);
    const rig = setup();
    rig.move(0);
    rig.move(FAR);
    rig.wait(999);
    expect(rig.peek.current.peeking).toBe(true);
    rig.wait(1);
    expect(rig.peek.current.peeking).toBe(false);
  });
});

describe('K1 the strip with reduced motion', { tags: ['critical'] }, () => {
  it('has no bounce and no ripple', () => {
    const reduced = CSS.slice(CSS.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toMatch(/__strip--shown \{\s*animation: none;/);
    expect(reduced).toMatch(/__strip--shown::after \{\s*content: none;/);
  });
});
