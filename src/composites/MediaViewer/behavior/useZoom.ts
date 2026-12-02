/* @layer renderer-components @kind hook */
import { useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { NEAR_FIT, ZOOM_STEPS } from '../MediaViewer.constants';
import type { MediaViewerZoom, StageCentre, ZoomState } from '../MediaViewer.type';
import { anchorOf } from './anchor-of';
import { centreOf } from './centre-of';
import { scrollFor } from './scroll-for';
import { stepLevel } from './step-level';
import { zoomLevels } from './zoom-levels';

const useZoom = (stageRef: RefObject<HTMLElement | null>, fitScale: number | null, resetKey: string): ZoomState => {
  const [zoom, setZoom] = useState<MediaViewerZoom>('fit');
  const [shownKey, setShownKey] = useState(resetKey);
  const centre = useRef<StageCentre | null>(null);
  if (shownKey !== resetKey) {
    setShownKey(resetKey);
    setZoom('fit');
  }
  const levels = zoomLevels(fitScale);
  const scale = zoom === 'fit' ? fitScale : zoom;
  const lower = stepLevel(levels, fitScale, scale, false);
  const higher = stepLevel(levels, fitScale, scale, true);

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const keep = centre.current;
    if (!stage || !keep) return;
    const { left, top } = scrollFor(keep, { width: stage.scrollWidth, height: stage.scrollHeight });
    stage.scrollLeft = left;
    stage.scrollTop = top;
    centre.current = null;
  }, [zoom, stageRef]);

  const change = (next: MediaViewerZoom | undefined) => {
    if (next === undefined || next === zoom) return;
    centre.current = centreOf(stageRef.current);
    setZoom(next);
  };

  const zoomBy = (factor: number, dx: number, dy: number): boolean => {
    if (scale === null || fitScale === null) return false;
    const smallest = Math.min(fitScale, ZOOM_STEPS[0] ?? 1);
    const largest = Math.max(fitScale, ZOOM_STEPS.at(-1) ?? 1);
    const target = Math.min(Math.max(scale * factor, smallest), largest);
    if (Math.abs(target - scale) < NEAR_FIT / 1000) return false;
    centre.current = anchorOf(stageRef.current, dx, dy);
    setZoom(Math.abs(target - fitScale) < NEAR_FIT ? 'fit' : target);
    return true;
  };

  return {
    zoom,
    scale,
    zoomIn: () => change(higher),
    zoomOut: () => change(lower),
    zoomBy,
    toggle: () => change(zoom === 'fit' ? 1 : 'fit'),
    fit: () => change('fit'),
    canIn: higher !== undefined,
    canOut: lower !== undefined,
  };
};

export { useZoom };
