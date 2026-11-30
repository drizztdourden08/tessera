/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { frameHead } from '../behavior/frame-head';
import { GHOST_ID } from '../behavior/frame-parts.constants';
import { kanbanItemClass } from '../behavior/kanban-item-class';
import type { KanbanCardData, KanbanGhostProps } from '../KanbanBoard.type';
import { KanbanCardBody } from './KanbanCardBody';
import { KanbanGroupFrame } from './KanbanGroupFrame';

const KanbanGhost = <Item extends KanbanCardData>({ card, frame, shared }: KanbanGhostProps<Item>) => {
  const head = frameHead(frame);
  return (
    <Box as="li" className={`${kanbanItemClass(frame, shared)} kanban__ghost`} data-group={frame?.part} data-flip={GHOST_ID} aria-hidden="true" inert>
      {head && <KanbanGroupFrame group={head.group} column={head.column} listId={head.listId} shared={shared} />}
      <KanbanCardBody card={card} shared={shared} className="kanban__ghost-card" />
    </Box>
  );
};

export { KanbanGhost };
