/* @layer tooling-scripts @kind test */
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Select } from '../src/primitives/Select';
import { optionsSetup } from '../src/primitives/Select/behavior/options-setup';
import { helpFits } from '../src/primitives/listbox/help-fits';

const PLAIN = [{ value: 'none', label: 'None' }];
const DESCRIBED = [
  { value: 'chaos', label: 'Chaos', description: 'Everything that can move does' },
  { value: 'plain', label: 'Plain' },
];

describe('K1 Select options with a description', { tags: ['critical'] }, () => {
  it('gives the name its own width and the description what is left', () => {
    const { columns, described } = optionsSetup({ options: DESCRIBED }, 'No options');
    expect(columns.map((column) => [column.id, column.width])).toEqual([['label', 'auto'], ['description', 'fill']]);
    expect(described).toBe(true);
  });

  it('keeps one column when no option has a description', () => {
    const { columns, described } = optionsSetup({ options: PLAIN }, 'No options');
    expect(columns.map((column) => column.id)).toEqual(['label']);
    expect(described).toBe(false);
  });

  it('reads the name first, then the whole description', () => {
    const html = renderToString(createElement(Select, { options: DESCRIBED, value: 'plain', onChange: () => {}, inline: true, defaultOpen: true }));
    const text = html.replaceAll(/<[^>]*>/g, ' ');
    expect(text.indexOf('Chaos')).toBeGreaterThan(-1);
    expect(text.indexOf('Chaos')).toBeLessThan(text.indexOf('Everything that can move does'));
  });

  it('goes beside the name only when the needed width fits', () => {
    expect(helpFits(300, 300)).toBe(true);
    expect(helpFits(320, 300)).toBe(false);
  });
});
