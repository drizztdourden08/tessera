/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import type { KanbanCardData, KanbanGhostProps } from '../KanbanBoard.type';
import { KanbanCardBody } from './KanbanCardBody';

const KanbanGhost = <Item extends KanbanCardData>({ card, shared }: KanbanGhostProps<Item>) => (
  <Box as="li" className="kanban__item kanban__ghost" aria-hidden="true">
    <KanbanCardBody card={card} shared={shared} className="kanban__ghost-card" />
  </Box>
);

export { KanbanGhost };
