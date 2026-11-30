/* @layer renderer-components @kind logic */
import type { PointerEvent, RefObject } from 'react';
import type { ReorderDrag } from '../../reorder/reorder.type';
import type { CardGrab } from './card-lift.type';

const boardPointerMove = (drag: ReorderDrag, grab: RefObject<CardGrab | null>) => (event: PointerEvent<HTMLElement>): void => {
  if (drag.dragging !== null) drag.handlers(grab.current?.slot ?? drag.dragging).onPointerMove(event);
};

export { boardPointerMove };
