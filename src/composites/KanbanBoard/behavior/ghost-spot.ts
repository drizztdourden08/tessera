/* @layer renderer-components @kind util */
import type { KanbanColumn } from '../KanbanBoard.type';
import { boardMove } from './board-move';
import type { CardSpot } from './card-lift.type';
import { placeOfSlot } from './place-of-slot';
import { sizesOf } from './sizes-of';

const ghostSpot = (columns: readonly KanbanColumn[], from: number, target: number): CardSpot | undefined => {
  const move = boardMove(columns, from, target);
  if (move) return move.to;
  const source = placeOfSlot(sizesOf(columns), from);
  const column = columns[source.column];
  return column ? { columnId: column.id, index: source.index } : undefined;
};

export { ghostSpot };
