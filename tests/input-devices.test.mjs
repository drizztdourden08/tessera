/* @layer tooling-scripts @kind test */
import { describe, expect, it } from 'vitest';
import { CONTROLLER_SILHOUETTE_PATHS } from '../src/composites/ControllerSilhouette';
import { keyboardGeometry } from '../src/composites/KeyboardLayout';
import { inputIconData } from '../src/primitives/InputIcon';
import { shortcutClass } from '../src/primitives/Shortcut/behavior/shortcut-class';

const NAMED_CODES = /^(?:Key[A-Z]|Digit\d|F\d+|Numpad\d|[A-Z][A-Za-z]+)$/;

const placeOf = (code) => keyboardGeometry('full').keys.find((key) => key.code === code);

describe('KeyboardLayout positions', { tags: ['critical'] }, () => {
  it('gives every key its own KeyboardEvent.code', () => {
    const codes = keyboardGeometry('full').keys.map((key) => key.code);
    expect(codes).toHaveLength(104);
    expect(new Set(codes).size).toBe(104);
    expect(codes.filter((code) => !NAMED_CODES.test(code))).toEqual([]);
  });

  it('places keys in key units', () => {
    expect(placeOf('KeyW')).toMatchObject({ key: 'W', x: 2.5, y: 2.5, w: 1, h: 1 });
    expect(placeOf('Space')).toMatchObject({ x: 3.75, y: 5.5, w: 6.25 });
    expect(placeOf('NumpadEnter')).toMatchObject({ key: 'enter', x: 21.5, y: 4.5, h: 2 });
    expect(keyboardGeometry('tenkeyless').keys.some((key) => key.code.startsWith('Num'))).toBe(false);
  });
});

describe('Shortcut pressed look', { tags: ['critical'] }, () => {
  it('fills a cap only while it is pressed', () => {
    const base = { animate: false, fill: false, size: 'md', className: undefined, pressedLook: 'filled' };
    expect(shortcutClass({ ...base, state: 'pressed' })).toContain('shortcut--filled');
    expect(shortcutClass({ ...base, state: 'lit' })).not.toContain('shortcut--filled');
    expect(shortcutClass({ ...base, state: 'pressed', pressedLook: 'edge' })).not.toContain('shortcut--filled');
  });
});

describe('GameCube pad', { tags: ['critical'] }, () => {
  it('has its own outline and its own X and Y shapes', () => {
    expect(CONTROLLER_SILHOUETTE_PATHS.gamecube).toMatch(/^M ?200/);
    const bodyOf = (name) => inputIconData({ family: 'gamecube', name }).body.split(' Z')[0];
    expect(bodyOf('x')).not.toBe(bodyOf('y'));
  });
});
