/* @layer renderer-components @kind logic */
import type { StageCentre } from '../MediaViewer.type';
import { anchorOf } from './anchor-of';

const centreOf = (stage: HTMLElement | null): StageCentre | null => (stage
  ? anchorOf(stage, stage.clientWidth / 2, stage.clientHeight / 2)
  : null);

export { centreOf };
