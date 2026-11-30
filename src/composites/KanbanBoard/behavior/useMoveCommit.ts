/* @layer renderer-components @kind hook */
import { useRef } from 'react';
import type { RefObject } from 'react';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { useMoveFocus } from '../../reorder/useMoveFocus';
import type { KanbanBoardProps, KanbanCardData, KanbanMove } from '../KanbanBoard.type';
import { cardPlace } from './card-place';
import { listOfColumn } from './list-of-column';
import { moveNeighbours } from './move-neighbours';

const useMoveCommit = <Card extends KanbanCardData>(props: KanbanBoardProps<Card>, boardRef: RefObject<HTMLElement | null>) => {
  const { columns, onMove, cardLabel = (card: Card) => card.id } = props;
  const { kanbanBoard } = useTesseraStrings();
  const landingRef = useRef<HTMLElement | null>(null);
  const focus = useMoveFocus(landingRef);
  const commit = (move: KanbanMove, follow: boolean): void => {
    const target = columns.find((column) => column.id === move.to.columnId);
    const place = cardPlace(columns, move.cardId);
    const card = place && columns[place.column]?.cards[place.index];
    if (!target || !card) return;
    const total = move.from.columnId === move.to.columnId ? target.cards.length : target.cards.length + 1;
    focus.announce(kanbanBoard.moved(cardLabel(card), target.title, move.to.index + 1, total));
    if (follow) {
      landingRef.current = listOfColumn(boardRef.current, target.id);
      focus.expect(move.cardId);
    }
    onMove(moveNeighbours(columns, move));
  };
  return { commit, message: focus.message };
};

export { useMoveCommit };
