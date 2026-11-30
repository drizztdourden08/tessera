/* @layer stories @kind component */
import { useState } from 'react';
import { KanbanBoard, moveCard } from '../../../src/composites';
import { Box } from '../../../src/primitives';
import { demoColumns, initialColumns } from './kanban-demo-columns';
import { demoSettings } from './kanban-demo-settings';
import type { KanbanDemoProps, Task } from './kanban-board.type';
import { TaskCard } from './TaskCard';

const NEEDS_YOU: readonly string[] = ['login', 'cache'];

const edgeToneOf = (edges: boolean | undefined) => (edges ? (task: Task) => (NEEDS_YOU.includes(task.id) ? 'danger' as const : undefined) : undefined);

const KanbanDemo = (props: KanbanDemoProps) => {
  const { edges, columnHeight, grip, foldable, stack, heads, cardDrag, dropOnlyDone } = props;
  const { width, columnWidth, folded, emptyReview, slots, addForm } = demoSettings(props);
  const [dragged, setDragged] = useState<string | null>(null);
  const [columns, setColumns] = useState(() => initialColumns(emptyReview));
  const addCard = (title: string): void =>
    setColumns((now) => now.map((column) => (column.id === 'todo' ? { ...column, cards: [{ id: `new-${title}-${column.cards.length}`, title, tags: [] }, ...column.cards] } : column)));
  const shown = demoColumns(columns, { slots, addForm, heads, dropOnlyDone }, addCard);
  return (
    <Box className={`kanban-story__frame kanban-story__frame--${width}`} data-dragged={dragged ?? undefined}>
      <KanbanBoard<Task>
        label="Sprint 12"
        columnWidth={columnWidth}
        columnHeight={columnHeight}
        grip={grip}
        cardDrag={cardDrag}
        onDragStateChange={dropOnlyDone ? (drag) => setDragged(drag?.cardId ?? null) : undefined}
        foldable={foldable}
        stack={stack}
        columns={shown}
        cardLabel={(task) => task.title}
        renderCard={(task) => <TaskCard task={task} />}
        cardEdgeTone={edgeToneOf(edges)}
        onMove={(move) => setColumns((now) => moveCard(now, move))}
        defaultCollapsed={folded === 'none' ? [] : [folded]}
      />
    </Box>
  );
};

export { KanbanDemo };
