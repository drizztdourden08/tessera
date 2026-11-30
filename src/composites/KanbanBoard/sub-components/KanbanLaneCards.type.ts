/* @layer renderer-components @kind types */
import type { KanbanCardData, KanbanColumn, KanbanShared } from '../KanbanBoard.type';

interface KanbanLaneCardsProps<Item extends KanbanCardData> {
  column: KanbanColumn<Item>;
  cards: readonly Item[];
  listId: string;
  start: number;
  endMark: boolean;
  dropOnly: boolean;
  shared: KanbanShared<Item>;
}

export type { KanbanLaneCardsProps };
