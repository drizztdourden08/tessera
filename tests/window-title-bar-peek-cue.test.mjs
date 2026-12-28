/* @layer tooling-scripts @kind test */
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { WindowTitleBar } from '../src/composites/WindowTitleBar';

const ignore = () => undefined;

const render = (props) => renderToStaticMarkup(h(WindowTitleBar, { title: 'Demo', onControl: ignore, ...props }));

const CUE = 'window-title-bar__cue';
const STRIP = 'window-title-bar__strip';

describe('K1 the strip replaces the cue per window mode', { tags: ['critical'] }, () => {
  it('draws the strip and no cue by default', () => {
    for (const props of [{ concealed: true }, { fullscreen: true }]) {
      expect(render(props)).toContain(STRIP);
      expect(render(props)).not.toContain(CUE);
    }
  });

  it('draws the cue only in the mode whose strip is off', () => {
    const peekStrip = { fullscreen: false };
    expect(render({ fullscreen: true, peekStrip })).toContain(CUE);
    expect(render({ fullscreen: true, peekStrip })).not.toContain(STRIP);
    expect(render({ concealed: true, peekStrip })).not.toContain(CUE);
  });

  it('draws neither while the bar is in place', () => {
    expect(render({})).not.toContain(CUE);
    expect(render({})).not.toContain(STRIP);
  });
});
