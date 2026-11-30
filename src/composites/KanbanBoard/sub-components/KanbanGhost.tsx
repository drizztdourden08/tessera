/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { kanbanItemClass } from '../behavior/kanban-item-class';
import type { KanbanCardData, KanbanGhostProps } from '../KanbanBoard.type';
import { KanbanCardBody } from './KanbanCardBody';

const KanbanGhost = <Item extends KanbanCardData>({ card, frame, shared }: KanbanGhostProps<Item>) => (
  <Box as="li" className={`${kanbanItemClass(frame, shared)} kanban__ghost`} data-group={frame?.part} aria-hidden="true">
    <KanbanCardBody card={card} shared={shared} className="kanban__ghost-card" />
  </Box>
);

export { KanbanGhost };
