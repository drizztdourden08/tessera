/* @layer renderer-components @kind logic */
import { LINE_DELTA_PX, PINCH_BOOST, WHEEL_ZOOM_RATE } from '../MediaViewer.constants';

const wheelFactor = (deltaY: number, deltaMode: number, ctrl: boolean): number => {
  const pixels = deltaMode === 1 ? deltaY * LINE_DELTA_PX : deltaY;
  return Math.exp(-pixels * WHEEL_ZOOM_RATE * (ctrl ? PINCH_BOOST : 1));
};

export { wheelFactor };
