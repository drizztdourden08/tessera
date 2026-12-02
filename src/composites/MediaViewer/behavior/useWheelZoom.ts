/* @layer renderer-components @kind hook */
import { useEffect, useEffectEvent } from 'react';
import type { RefObject } from 'react';
import type { ZoomState } from '../MediaViewer.type';
import { wheelFactor } from './wheel-factor';

const useWheelZoom = (stageRef: RefObject<HTMLElement | null>, zoom: ZoomState, enabled: boolean): void => {
  const onWheel = useEffectEvent((event: WheelEvent) => {
    const stage = stageRef.current;
    if (!stage || event.deltaY === 0) return;
    const box = stage.getBoundingClientRect();
    const factor = wheelFactor(event.deltaY, event.deltaMode, event.ctrlKey);
    if (zoom.zoomBy(factor, event.clientX - box.left, event.clientY - box.top)) event.preventDefault();
  });
  useEffect(() => {
    const stage = stageRef.current;
    if (!enabled || !stage) return undefined;
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => stage.removeEventListener('wheel', onWheel);
  }, [stageRef, enabled]);
};

export { useWheelZoom };
