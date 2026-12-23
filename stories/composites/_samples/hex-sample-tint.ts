/* @layer stories @kind logic */
import type { HexTint } from '../../../src/composites';

const hexSampleTint = (offset: number): HexTint | null => {
  if (offset < 16) return 'blue';
  if (offset < 24) return 'green';
  return offset >= 510 || (offset >= 30 && offset < 32) ? 'violet' : null;
};

export { hexSampleTint };
