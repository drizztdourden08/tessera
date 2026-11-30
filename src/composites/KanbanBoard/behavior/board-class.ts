/* @layer renderer-components @kind logic */
import type { KanbanBoardProps } from '../KanbanBoard.type';

type BoardClassProps = Pick<KanbanBoardProps, 'columnWidth' | 'columnHeight' | 'grip' | 'cardDrag' | 'className'>;

const boardClass = ({ columnWidth = 'fixed', columnHeight = 'stretch', grip = true, cardDrag = false, className }: BoardClassProps): string =>
  ['kanban', columnWidth === 'fill' && 'kanban--fill', columnHeight === 'fit' && 'kanban--fit', !grip && 'kanban--no-grip', cardDrag && 'kanban--card-drag', className].filter(Boolean).join(' ');

export { boardClass };
