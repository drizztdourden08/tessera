/* @layer renderer-components @kind component */
import type { ReactNode } from 'react';
import { Badge } from '../../../primitives/Badge';
import { Box } from '../../../primitives/Box';
import { Span } from '../../../primitives/text-elements';
import type { KanbanCardData, KanbanColumn } from '../KanbanBoard.type';

interface KanbanRailProps<Item extends KanbanCardData> {
  column: KanbanColumn<Item>;
  count: number;
  name: string;
  toggle: ReactNode;
}

const KanbanRail = <Item extends KanbanCardData>({ column, count, name, toggle }: KanbanRailProps<Item>) => (
  <Box role="group" aria-label={name} surface="sunken" className="kanban__rail">
    {toggle}
    <Badge variant="inline" value={count} color="tame" />
    {column.badge != null && <Box className="kanban__rail-badge">{column.badge}</Box>}
    <Span className="kanban__rail-title">{column.title}</Span>
  </Box>
);

export { KanbanRail };
