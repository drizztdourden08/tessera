/* @layer renderer-components @kind types */
import type { ReactNode } from 'react';
import type { KanbanCardData, KanbanColumn } from '../KanbanBoard.type';

interface KanbanRailProps<Item extends KanbanCardData> {
  column: KanbanColumn<Item>;
  count: number;
  name: string;
  toggle: ReactNode;
}

export type { KanbanRailProps };
