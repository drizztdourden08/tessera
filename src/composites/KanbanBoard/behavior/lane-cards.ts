/* @layer renderer-components @kind logic */
import type { KanbanCardData, KanbanColumn } from '../KanbanBoard.type';

const isDropOnly = (column: KanbanColumn): boolean => column.dropOnly === true;

const laneCards = <Item extends KanbanCardData>(column: KanbanColumn<Item>): readonly Item[] => (isDropOnly(column) ? [] : column.cards);

export { isDropOnly, laneCards };
