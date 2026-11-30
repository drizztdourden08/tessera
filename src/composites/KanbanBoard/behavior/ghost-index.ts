/* @layer renderer-components @kind util */
import type { KanbanCardData } from '../KanbanBoard.type';
import type { CardLift } from './card-lift.type';

const ghostIndex = (cards: readonly KanbanCardData[], columnId: string, lift: CardLift | null): number | undefined => {
  if (!lift || lift.spot.columnId !== columnId) return undefined;
  const next = cards.filter((card) => card.id !== lift.cardId)[lift.spot.index];
  return next ? cards.indexOf(next) : cards.length;
};

export { ghostIndex };
