/* @layer renderer-components @kind component */
import { useId } from 'react';
import { Badge } from '../../../primitives/Badge';
import { Box } from '../../../primitives/Box';
import { Span } from '../../../primitives/text-elements';
import { tagHueClass } from '../../../primitives/tag-hue/tag-hue-class';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { framePart } from '../behavior/frame-part';
import { groupRuns } from '../behavior/group-runs';
import { sizesOf } from '../behavior/sizes-of';
import { slotOf } from '../behavior/slot-of';
import { NO_END } from '../KanbanBoard.constants';
import type { KanbanCardData, KanbanColumnProps } from '../KanbanBoard.type';
import { KanbanCard } from './KanbanCard';
import { KanbanLaneHead } from './KanbanLaneHead';
import { KanbanToggle } from './KanbanToggle';
import './KanbanLane.css';

const KanbanLane = <Item extends KanbanCardData>({ column, index, collapsed, shared }: KanbanColumnProps<Item>) => {
  const { kanbanBoard } = useTesseraStrings();
  const listId = useId();
  const { id, title, badge, top, accent, dropOnly = false } = column;
  const cards = dropOnly ? [] : column.cards;
  const start = slotOf(sizesOf(shared.columns), index, 0);
  const toggle = !shared.foldable ? null : <KanbanToggle columnId={id} title={title} collapsed={collapsed} controls={collapsed ? undefined : listId} onToggle={shared.onToggle} />;
  const name = kanbanBoard.column(title, cards.length);
  if (collapsed) {
    return (
      <Box role="group" aria-label={name} surface="sunken" className="kanban__rail">
        {toggle}
        <Badge variant="inline" value={cards.length} color="tame" />
        {badge != null && <Box className="kanban__rail-badge">{badge}</Box>}
        <Span className="kanban__rail-title">{title}</Span>
      </Box>
    );
  }
  const endMark = shared.drag.dropMark(start + cards.length, NO_END) === 'before';
  return (
    <Box role="group" aria-label={name} surface="sunken" className={accent === undefined ? 'kanban__column' : `kanban__column ${tagHueClass(accent)}`}>
      <KanbanLaneHead column={column} toggle={toggle} />
      {top != null && <Box className="kanban__top">{top}</Box>}
      <Box as="ul" id={listId} aria-label={title} className={dropOnly ? 'kanban__list kanban__list--drop-only' : 'kanban__list'} data-board-list={id} data-drop={endMark && cards.length === 0 ? 'before' : undefined}>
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
      </Box>
    </Box>
  );
};

export { KanbanLane };
