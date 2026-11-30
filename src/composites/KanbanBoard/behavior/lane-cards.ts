/* @layer renderer-components @kind logic */
import type { KanbanCardData, KanbanColumn } from '../KanbanBoard.type';
import { isDropOnly } from './is-drop-only';

const laneCards = <Item extends KanbanCardData>(column: KanbanColumn<Item>): readonly Item[] => (isDropOnly(column) ? [] : column.cards);

export { laneCards };
