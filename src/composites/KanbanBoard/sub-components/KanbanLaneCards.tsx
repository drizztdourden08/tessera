/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { framePart } from '../behavior/frame-part';
import { groupRuns } from '../behavior/group-runs';
import type { KanbanCardData, KanbanColumn, KanbanShared } from '../KanbanBoard.type';
import { KanbanCard } from './KanbanCard';

interface KanbanLaneCardsProps<Item extends KanbanCardData> {
  column: KanbanColumn<Item>;
  cards: readonly Item[];
  listId: string;
  start: number;
  endMark: boolean;
  dropOnly: boolean;
  shared: KanbanShared<Item>;
}

const KanbanLaneCards = <Item extends KanbanCardData>({ column, cards, listId, start, endMark, dropOnly, shared }: KanbanLaneCardsProps<Item>) => {
  const { kanbanBoard } = useTesseraStrings();
  return (
    <>
      {groupRuns(cards).flatMap(({ group, cards: run }) =>
        run.map(({ card, at }, place) => (
          <KanbanCard
            key={card.id}
            card={card}
            frame={group === undefined ? undefined : { group, column, listId, part: framePart(place, run.length) }}
            slot={start + at}
            last={endMark && at === cards.length - 1}
            shared={shared}
          />
        )),
      )}
      {cards.length === 0 && !dropOnly && <Box as="li" className="kanban__empty">{kanbanBoard.empty}</Box>}
    </>
  );
};

export { KanbanLaneCards };
