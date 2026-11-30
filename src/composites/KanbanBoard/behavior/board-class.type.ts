/* @layer renderer-components @kind types */
import type { KanbanBoardProps } from '../KanbanBoard.type';

type BoardClassProps = Pick<KanbanBoardProps, 'columnWidth' | 'columnHeight' | 'grip' | 'cardDrag' | 'className'>;

export type { BoardClassProps };
