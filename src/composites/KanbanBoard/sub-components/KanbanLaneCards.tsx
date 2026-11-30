/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { cardOf } from '../behavior/card-of';
import { frameParts } from '../behavior/frame-parts';
import { GHOST_ID } from '../behavior/frame-parts.constants';
import { ghostIndex } from '../behavior/ghost-index';
import type { KanbanCardData } from '../KanbanBoard.type';
import { KanbanCard } from './KanbanCard';
import { KanbanGhost } from './KanbanGhost';
import type { KanbanLaneCardsProps } from './KanbanLaneCards.type';

const KanbanLaneCards = <Item extends KanbanCardData>({ column, cards, listId, start, dropOnly, shared }: KanbanLaneCardsProps<Item>) => {
  const { kanbanBoard } = useTesseraStrings();
  const ghost = ghostIndex(cards, column.id, shared.lift);
  const places = frameParts(cards, shared.lift?.cardId, ghost);
  const lifted = shared.lift && cardOf(shared.columns, shared.lift.cardId);
  const ghostNode = ghost !== undefined && lifted ? <KanbanGhost key={GHOST_ID} card={lifted} frame={places.get(GHOST_ID)} shared={shared} /> : null;
  const nodes = cards.flatMap((card, at) => {
    const place = places.get(card.id);
    const item = <KanbanCard key={card.id} card={card} frame={place && { ...place, column, listId }} slot={start + at} shared={shared} />;
    return ghost === at && ghostNode ? [ghostNode, item] : [item];
  });
  if (ghost === cards.length && ghostNode) nodes.push(ghostNode);
  return (
    <>
      {nodes}
      {cards.length === 0 && !dropOnly && ghost === undefined && <Box as="li" className="kanban__empty">{kanbanBoard.empty}</Box>}
    </>
  );
};

export { KanbanLaneCards };
