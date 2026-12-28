/* @layer tooling-scripts @kind test */
import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { peekMode } from '../src/composites/WindowTitleBar/behavior/peek-mode';
import { usePeek } from '../src/composites/WindowTitleBar/behavior/usePeek';
import { PEEK_HINT_IDLE_MS, PEEK_LINGER_MS } from '../src/composites/WindowTitleBar/WindowTitleBar.constants';
import { mountHook } from './hook-harness.mjs';
import { fakeBar } from './peek-bar-fixture.mjs';

vi.mock('react', async (importOriginal) => ({ ...(await importOriginal()), ...(await import('./hook-harness.mjs')).hooks }));

const CSS = readFileSync(new URL('../src/composites/WindowTitleBar/sub-components/TitleBarPeekStrip.css', import.meta.url), 'utf8');

const FAR = 400;
const outside = {};

const setup = (follow = true, lingerMs = undefined) => {
  const { listeners, ref } = fakeBar();
  const peek = mountHook(() => usePeek(true, ref, follow, false, lingerMs));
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
    const rig = setup();
    rig.move(0);
    rig.move(FAR);
    rig.wait(999);
    expect(rig.peek.current.peeking).toBe(true);
    rig.wait(1);
    expect(rig.peek.current.peeking).toBe(false);
  });
});

describe('K1 the strip and the linger are set per window mode', { tags: ['critical'] }, () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('shows the strip in both modes by default', () => {
    expect(peekMode({}).strip).toBe(true);
    expect(peekMode({ fullscreen: true }).strip).toBe(true);
  });

  it('turns the strip off for one mode only', () => {
    const peekStrip = { fullscreen: false };
    expect(peekMode({ fullscreen: true, peekStrip }).strip).toBe(false);
    expect(peekMode({ fullscreen: false, peekStrip }).strip).toBe(true);
    expect(peekMode({ peekStrip: { concealed: false } }).strip).toBe(false);
  });

  it('lingers 1000 ms concealed and 400 ms in full screen unless the app says otherwise', () => {
    expect(PEEK_LINGER_MS).toEqual({ concealed: 1000, fullscreen: 400 });
    expect(peekMode({}).lingerMs).toBe(1000);
    expect(peekMode({ fullscreen: true }).lingerMs).toBe(400);
    expect(peekMode({ fullscreen: true, peekLinger: { fullscreen: 250 } }).lingerMs).toBe(250);
    expect(peekMode({ peekLinger: { fullscreen: 250 } }).lingerMs).toBe(1000);
  });

  it('hides the full bar after the linger it is given', () => {
    const rig = setup(true, PEEK_LINGER_MS.fullscreen);
    rig.move(0);
    rig.move(FAR);
    rig.wait(399);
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
