/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { cardOf } from '../behavior/card-of';
import { framePart } from '../behavior/frame-part';
import { ghostIndex } from '../behavior/ghost-index';
import { groupRuns } from '../behavior/group-runs';
import type { KanbanCardData } from '../KanbanBoard.type';
import { KanbanCard } from './KanbanCard';
import { KanbanGhost } from './KanbanGhost';
import type { KanbanLaneCardsProps } from './KanbanLaneCards.type';

const KanbanLaneCards = <Item extends KanbanCardData>({ column, cards, listId, start, dropOnly, shared }: KanbanLaneCardsProps<Item>) => {
  const { kanbanBoard } = useTesseraStrings();
  const nodes = groupRuns(cards).flatMap(({ group, cards: run }) =>
    run.map(({ card, at }, place) => (
      <KanbanCard
        key={card.id}
        card={card}
        frame={group === undefined ? undefined : { group, column, listId, part: framePart(place, run.length) }}
        slot={start + at}
        shared={shared}
      />
    )),
  );
  const ghost = ghostIndex(cards, column.id, shared.lift);
  const lifted = shared.lift && cardOf(shared.columns, shared.lift.cardId);
  if (ghost !== undefined && lifted) nodes.splice(ghost, 0, <KanbanGhost key="ghost" card={lifted} shared={shared} />);
  return (
    <>
      {nodes}
      {cards.length === 0 && !dropOnly && ghost === undefined && <Box as="li" className="kanban__empty">{kanbanBoard.empty}</Box>}
    </>
  );
};

export { KanbanLaneCards };
