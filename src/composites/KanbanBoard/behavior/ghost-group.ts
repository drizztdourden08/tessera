/* @layer renderer-components @kind util */
import type { KanbanCardData } from '../KanbanBoard.type';

const ghostGroup = (before: KanbanCardData | undefined, after: KanbanCardData | undefined): string | undefined =>
  before?.group !== undefined && before.group === after?.group ? before.group : undefined;

export { ghostGroup };
