/* @layer renderer-components @kind types */
import type { ReorderPoint } from '../../reorder/reorder.type';

interface CardGrab {
  slot: number;
  dx: number;
  dy: number;
  width: number;
}

interface CardSpot {
  columnId: string;
  index: number;
}

interface CardLift {
  cardId: string;
  spot: CardSpot;
  point: ReorderPoint;
  grab: CardGrab;
}

export type { CardGrab, CardLift, CardSpot };
