/* @layer renderer-components @kind logic */
import { SAME_SCALE } from '../MediaViewer.constants';
import type { MediaViewerZoom } from '../MediaViewer.type';

const valueOf = (level: MediaViewerZoom, fitScale: number | null): number => (level === 'fit' ? (fitScale ?? 1) : level);

const stepLevel = (levels: readonly MediaViewerZoom[], fitScale: number | null, scale: number | null, up: boolean): MediaViewerZoom | undefined => {
  if (scale === null) return undefined;
  const ahead = (level: MediaViewerZoom) => (up
    ? valueOf(level, fitScale) > scale + SAME_SCALE
    : valueOf(level, fitScale) < scale - SAME_SCALE);
  const found = levels.filter(ahead);
  return up ? found.at(0) : found.at(-1);
};

export { stepLevel };
