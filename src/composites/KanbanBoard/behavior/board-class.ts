/* @layer renderer-components @kind logic */
import type { BoardClassProps } from './board-class.type';

const boardClass = ({ columnWidth = 'fixed', columnHeight = 'stretch', grip = true, cardDrag = false, className }: BoardClassProps): string =>
  ['kanban', columnWidth === 'fill' && 'kanban--fill', columnHeight === 'fit' && 'kanban--fit', !grip && 'kanban--no-grip', cardDrag && 'kanban--card-drag', className].filter(Boolean).join(' ');

export { boardClass };
