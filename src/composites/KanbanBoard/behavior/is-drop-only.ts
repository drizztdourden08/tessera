/* @layer renderer-components @kind logic */
import type { KanbanColumn } from '../KanbanBoard.type';

const isDropOnly = (column: KanbanColumn): boolean => column.dropOnly === true;

export { isDropOnly };
