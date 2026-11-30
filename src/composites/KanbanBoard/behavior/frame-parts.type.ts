/* @layer renderer-components @kind types */
import type { KanbanFramePart } from '../KanbanBoard.type';

interface FramePlace {
  group: string;
  part: KanbanFramePart;
}

export type { FramePlace };
