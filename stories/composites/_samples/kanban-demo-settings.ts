/* @layer stories @kind logic */
import type { KanbanDemoProps } from './kanban-board.type';

const demoSettings = ({ width, columnWidth, folded, emptyReview, slots, addForm }: KanbanDemoProps) => ({
  width: width ?? 'full',
  columnWidth: columnWidth ?? 'fixed',
  folded: folded ?? 'none',
  emptyReview: emptyReview ?? false,
  slots: slots ?? false,
  addForm: addForm ?? false,
});

export { demoSettings };
