/* @layer renderer-components @kind logic */
import { tagHueClass } from '../../../primitives/tag-hue/tag-hue-class';
import type { KanbanColumn } from '../KanbanBoard.type';

const columnClass = (accent: KanbanColumn['accent']): string => (accent === undefined ? 'kanban__column' : `kanban__column ${tagHueClass(accent)}`);

const listClass = (dropOnly: boolean): string => (dropOnly ? 'kanban__list kanban__list--drop-only' : 'kanban__list');

export { columnClass, listClass };
