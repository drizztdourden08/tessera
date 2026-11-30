/* @layer renderer-components @kind component */
import { useId } from 'react';
import { Box } from '../../../primitives/Box';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { isDropOnly } from '../behavior/is-drop-only';
import { columnClass } from '../behavior/lane-class';
import { laneCards } from '../behavior/lane-cards';
import { listClass } from '../behavior/list-class';
import { sizesOf } from '../behavior/sizes-of';
import { slotOf } from '../behavior/slot-of';
import { NO_END } from '../KanbanBoard.constants';
import type { KanbanCardData, KanbanColumnProps } from '../KanbanBoard.type';
import { KanbanLaneCards } from './KanbanLaneCards';
import { KanbanLaneHead } from './KanbanLaneHead';
import { KanbanRail } from './KanbanRail';
import { KanbanToggle } from './KanbanToggle';
import './KanbanLane.css';

const KanbanLane = <Item extends KanbanCardData>({ column, index, collapsed, shared }: KanbanColumnProps<Item>) => {
  const { kanbanBoard } = useTesseraStrings();
  const listId = useId();
  const { id, title, top, accent } = column;
  const dropOnly = isDropOnly(column);
  const cards = laneCards(column);
  const start = slotOf(sizesOf(shared.columns), index, 0);
  const toggle = !shared.foldable ? null : <KanbanToggle columnId={id} title={title} collapsed={collapsed} controls={collapsed ? undefined : listId} onToggle={shared.onToggle} />;
  const name = kanbanBoard.column(title, cards.length);
  if (collapsed) return <KanbanRail column={column} count={cards.length} name={name} toggle={toggle} />;
  const endMark = shared.drag.dropMark(start + cards.length, NO_END) === 'before';
  return (
    <Box role="group" aria-label={name} surface="sunken" className={columnClass(accent)}>
      <KanbanLaneHead column={column} toggle={toggle} />
      {top != null && <Box className="kanban__top">{top}</Box>}
      <Box as="ul" id={listId} aria-label={title} className={listClass(dropOnly)} data-board-list={id} data-drop={endMark && cards.length === 0 ? 'before' : undefined}>
        <KanbanLaneCards column={column} cards={cards} listId={listId} start={start} endMark={endMark} dropOnly={dropOnly} shared={shared} />
      </Box>
    </Box>
  );
};

export { KanbanLane };
