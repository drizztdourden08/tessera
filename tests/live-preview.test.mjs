/* @layer tooling-scripts @kind test */
import { describe, expect, it } from 'vitest';
import { previewScale } from '../src/composites/LivePreview/behavior/preview-scale';
import { previewStatus } from '../src/composites/LivePreview/behavior/preview-status';

describe('LivePreview', { tags: ['critical'] }, () => {
  it('scales the page down to the box width and never up', () => {
    expect(previewScale(480, 1920)).toBe(0.25);
    expect(previewScale(1920, 1920)).toBe(1);
    expect(previewScale(4000, 1920)).toBe(1);
  });

  it('gives no scale before the box or the page has a width', () => {
    expect(previewScale(0, 1920)).toBe(0);
    expect(previewScale(480, 0)).toBe(0);
    expect(previewScale(Number.NaN, 1920)).toBe(0);
  });

  it('is loading until the frame reports, and an error for an empty src', () => {
    expect(previewStatus('page.html', null)).toBe('loading');
    expect(previewStatus('page.html', 'ready')).toBe('ready');
    expect(previewStatus('page.html', 'error')).toBe('error');
    expect(previewStatus('', null)).toBe('error');
    expect(previewStatus('', 'ready')).toBe('error');
  });
});
