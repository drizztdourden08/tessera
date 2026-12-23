/* @layer tooling-scripts @kind test */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { usePointerFocusBack } from '../src/composites/WindowTitleBar/behavior/usePointerFocusBack';
import { mountHook } from './hook-harness.mjs';

vi.mock('react', async (importOriginal) => ({ ...(await importOriginal()), ...(await import('./hook-harness.mjs')).hooks }));

const setup = () => {
  const doc = {};
  const element = () => ({
    nodeType: 1,
    offsetHeight: 0,
    isConnected: true,
    focus() { doc.activeElement = this; },
    blur() { doc.activeElement = doc.body; },
  });
  doc.body = element();
  const game = element();
  const trigger = element();
  const bar = { ownerDocument: doc, contains: (node) => node === trigger, querySelector: () => null };
  const hook = mountHook(() => usePointerFocusBack({ current: bar }, { current: null }, false));
  const click = () => {
    doc.activeElement = trigger;
    hook.current.onClick({ target: trigger });
    vi.runAllTimers();
  };
  return { doc, game, hook, click, trigger };
};

describe('K1 WindowTitleBar gives focus back after pointer use', { tags: ['critical'] }, () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('returns focus to what held it before the press', () => {
    const rig = setup();
    rig.doc.activeElement = rig.game;
    rig.hook.current.onPointerDownCapture();
    rig.click();
    expect(rig.doc.activeElement).toBe(rig.game);
  });

  it('leaves focus on the body when the body held it', () => {
    const rig = setup();
    rig.doc.activeElement = rig.doc.body;
    rig.hook.current.onPointerDownCapture();
    rig.click();
    expect(rig.doc.activeElement).toBe(rig.doc.body);
  });

  it('keeps focus on the bar once a key is used', () => {
    const rig = setup();
    rig.doc.activeElement = rig.game;
    rig.hook.current.onPointerDownCapture();
    rig.hook.current.onKeyDownCapture({ key: 'ArrowDown' });
    rig.click();
    expect(rig.doc.activeElement).toBe(rig.trigger);
  });
  it('returns focus to what held it before when Escape closes a menu opened by mouse', () => {
    const rig = setup();
    rig.doc.activeElement = rig.game;
    rig.hook.current.onPointerDownCapture();
    rig.hook.current.onKeyDownCapture({ key: 'Escape' });
    rig.click();
    expect(rig.doc.activeElement).toBe(rig.game);
  });

  it('keeps focus on the menu button when Escape closes a menu opened by keyboard', () => {
    const rig = setup();
    rig.doc.activeElement = rig.game;
    rig.hook.current.onKeyDownCapture({ key: 'Enter' });
    rig.hook.current.onKeyDownCapture({ key: 'Escape' });
    rig.click();
    expect(rig.doc.activeElement).toBe(rig.trigger);
  });
});
