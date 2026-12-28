/* @layer tooling-scripts @kind test */
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { useInlineEditField } from '../src/composites/InlineEdit/behavior/useInlineEditField';
import { guardCellControl } from '../src/primitives/dom/guard-cell-control';
import { nameEditKey } from '../src/primitives/field-control/name-edit-key';

const noop = () => undefined;
const press = (key, held = {}) => ({ key, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, nativeEvent: { isComposing: false }, stopPropagation: noop, preventDefault: noop, ...held });

const probe = (input) => {
  const seen = { commits: [], done: [], state: undefined };
  const Probe = () => {
    seen.state = useInlineEditField({
      value: 'old ', validate: undefined, multiline: false, onCommit: (value) => seen.commits.push(value), onDone: (back) => seen.done.push(back), ...input,
    });
    return null;
  };
  renderToString(h(Probe));
  return seen;
};

describe('K1 InlineEdit renderValue', { tags: ['critical'] }, () => {
  it('does not start the edit for a click on a link inside the drawn value', () => {
    const start = vi.fn();
    const link = { closest: () => link };
    const row = { contains: (other) => other === link };
    const handler = guardCellControl(start);
    handler({ target: link, currentTarget: row });
    expect(start).not.toHaveBeenCalled();
    handler({ target: { closest: () => null }, currentTarget: { contains: () => true } });
    expect(start).toHaveBeenCalledTimes(1);
  });
});

describe('K1 InlineEdit keys', { tags: ['critical'] }, () => {
  it('commits on Enter in a line and in a text area only on Mod+Enter', () => {
    expect(nameEditKey('Enter', false, false, false)).toBe('keep');
    expect(nameEditKey('Enter', false, true, false)).toBeNull();
    expect(nameEditKey('Enter', false, true, true)).toBe('keep');
    expect(nameEditKey('Escape', false, true, false)).toBe('undo');
  });
});

describe('K1 InlineEdit commit and cancel', { tags: ['critical'] }, () => {
  it('commits the trimmed text on Enter and puts focus back on the button', () => {
    const seen = probe({});
    seen.state.onKeyDown(press('Enter'));
    expect(seen.commits).toEqual(['old']);
    expect(seen.done).toEqual([true]);
  });

  it('stops the default of the Enter that commits, so the key does not open the field again', () => {
    const seen = probe({});
    const preventDefault = vi.fn();
    seen.state.onKeyDown(press('Enter', { preventDefault }));
    expect(seen.commits).toEqual(['old']);
    expect(preventDefault).toHaveBeenCalledTimes(1);
  });

  it('commits on blur without taking focus back', () => {
    const seen = probe({});
    seen.state.onBlur();
    expect(seen.commits).toEqual(['old']);
    expect(seen.done).toEqual([false]);
  });

  it('does not commit text that did not change, and still closes', () => {
    const seen = probe({ value: 'same' });
    seen.state.onKeyDown(press('Enter'));
    expect(seen.commits).toEqual([]);
    expect(seen.done).toEqual([true]);
  });

  it('cancels on Escape without a commit', () => {
    const seen = probe({});
    seen.state.onKeyDown(press('Escape'));
    expect(seen.commits).toEqual([]);
    expect(seen.done).toEqual([true]);
  });

  it('keeps Enter as a new line in a text area and commits on Mod+Enter', () => {
    const seen = probe({ multiline: true });
    seen.state.onKeyDown(press('Enter'));
    expect(seen.commits).toEqual([]);
    seen.state.onKeyDown(press('Enter', { ctrlKey: true }));
    expect(seen.commits).toEqual(['old']);
  });
});

describe('K1 InlineEdit validate', { tags: ['critical'] }, () => {
  const tooShort = (text) => (text.length < 5 ? 'At least 5 characters' : undefined);

  it('shows the message of validate for the trimmed text', () => {
    expect(probe({ validate: tooShort }).state.error).toBe('At least 5 characters');
    expect(probe({ validate: tooShort, value: 'long enough' }).state.error).toBeUndefined();
  });

  it('keeps editing and commits nothing while the text is not valid', () => {
    const seen = probe({ validate: tooShort });
    seen.state.onKeyDown(press('Enter'));
    seen.state.onBlur();
    expect(seen.commits).toEqual([]);
    expect(seen.done).toEqual([]);
  });
});
