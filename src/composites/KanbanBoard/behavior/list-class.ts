/* @layer renderer-components @kind logic */
const listClass = (dropOnly: boolean): string => (dropOnly ? 'kanban__list kanban__list--drop-only' : 'kanban__list');

export { listClass };
