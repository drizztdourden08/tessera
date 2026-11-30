/* @layer tooling-scripts @kind test */
import { describe, expect, it } from 'vitest';
import { activeBoxOf } from '../src/primitives/dom/active-box-of';
import { sameActiveBox } from '../src/primitives/dom/same-active-box';
import { toggleValue } from '../src/primitives/field-control/toggle-value';

const trackIn = (direction) => ({
  clientLeft: 1,
  clientWidth: 200,
  offsetWidth: 202,
  getBoundingClientRect: () => ({ left: 10, right: 212 }),
  ownerDocument: { defaultView: { getComputedStyle: () => ({ direction }) } },
});
const item = { getBoundingClientRect: () => ({ left: 41.5, right: 91.75, width: 50.25 }) };

describe('K1 the sliding marker of SegmentedControl and FloatingSwitch', { tags: ['critical'] }, () => {
  it('measures the chosen item from the left and from the start of the track, keeping fractions', () => {
    expect(activeBoxOf(trackIn('ltr'), item)).toEqual({ left: 30.5, start: 30.5, size: 50.25 });
    expect(activeBoxOf(trackIn('rtl'), item)).toEqual({ left: 30.5, start: 119.25, size: 50.25 });
    expect(activeBoxOf(trackIn('ltr'), null)).toBeNull();
  });

  it('keeps the same box when nothing moved', () => {
    expect(sameActiveBox({ left: 1, start: 1, size: 2 }, { left: 1, start: 1, size: 2 })).toBe(true);
    expect(sameActiveBox({ left: 1, start: 1, size: 2 }, { left: 1, start: 1, size: 3 })).toBe(false);
    expect(sameActiveBox(null, null)).toBe(true);
  });
});

describe('K1 toggleValue', { tags: ['critical'] }, () => {
  it('adds a value that is out and takes out a value that is in, keeping the order', () => {
    expect(toggleValue(['a', 'b'], 'c')).toEqual(['a', 'b', 'c']);
    expect(toggleValue(['a', 'b', 'c'], 'b')).toEqual(['a', 'c']);
    expect(toggleValue([], 'a')).toEqual(['a']);
  });
});
