/* @layer renderer-components @kind logic */
import type { StageCentre } from '../MediaViewer.type';

const anchorOf = (stage: HTMLElement | null, dx: number, dy: number): StageCentre | null => (stage
  ? {
    x: (stage.scrollLeft + dx) / Math.max(1, stage.scrollWidth),
    y: (stage.scrollTop + dy) / Math.max(1, stage.scrollHeight),
    dx,
    dy,
  }
  : null);

export { anchorOf };
