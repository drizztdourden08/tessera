/* @layer renderer-components @kind logic */
import type { NaturalSize, StageCentre } from '../MediaViewer.type';

const scrollFor = (anchor: StageCentre, size: NaturalSize): { left: number; top: number } => ({
  left: anchor.x * size.width - anchor.dx,
  top: anchor.y * size.height - anchor.dy,
});

export { scrollFor };
