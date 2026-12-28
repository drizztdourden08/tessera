/* @layer renderer-components @kind util */
import type { CSSProperties } from 'react';

const previewVars = (width: number, height: number, scale: number): CSSProperties => {
  const vars: Record<`--${string}`, number | string> = {
    '--live-preview-w': `${width}px`,
    '--live-preview-h': `${height}px`,
    '--live-preview-ratio': `${width} / ${height}`,
    '--live-preview-scale': scale,
  };
  return vars;
};

export { previewVars };
