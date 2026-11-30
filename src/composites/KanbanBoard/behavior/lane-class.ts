/* @layer renderer-components @kind logic */
import { tagHueClass } from '../../../primitives/tag-hue/tag-hue-class';
import type { KanbanColumn } from '../KanbanBoard.type';

const columnClass = (accent: KanbanColumn['accent']): string => (accent === undefined ? 'kanban__column' : `kanban__column ${tagHueClass(accent)}`);

export { columnClass };
