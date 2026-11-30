/* @layer stories @kind component */
import { useState } from 'react';
import { InlineCreateForm, KanbanBoard, moveCard } from '../../../src/composites';
import { Badge, Box, Button } from '../../../src/primitives';
import { TASK_COLUMNS } from './kanban-board.constants';
import { withHeads } from './kanban-heads';
import type { KanbanDemoProps, Task, TaskColumn } from './kanban-board.type';
import { TaskCard } from './TaskCard';

const NEEDS_YOU: readonly string[] = ['login', 'cache'];

const edgeToneOf = (edges: boolean | undefined) => (edges ? (task: Task) => (NEEDS_YOU.includes(task.id) ? 'danger' as const : undefined) : undefined);

const withSlots = (column: TaskColumn): TaskColumn => {
  if (column.id === 'todo') {
    return { ...column, badge: <Badge variant="inline" value="quiet" color="info" />, action: <Button size="xs" variant="ghost">Add</Button> };
  }
  return column.id === 'doing' ? { ...column, action: <Button size="xs" variant="ghost">Add</Button> } : column;
};

const KanbanDemo = ({ width = 'full', columnWidth = 'fixed', folded = 'none', emptyReview = false, slots = false, addForm = false, edges, columnHeight, grip, foldable, stack, heads, cardDrag, dropOnlyDone }: KanbanDemoProps) => {
  const [dragged, setDragged] = useState<string | null>(null);
  const [columns, setColumns] = useState(() => TASK_COLUMNS.map((column) => (emptyReview && column.id === 'review' ? { ...column, cards: [] } : column)));
  const addCard = (title: string): void =>
    setColumns((now) => now.map((column) => (column.id === 'todo' ? { ...column, cards: [{ id: `new-${title}-${column.cards.length}`, title, tags: [] }, ...column.cards] } : column)));
  const withForm = (column: TaskColumn): TaskColumn => (column.id === 'todo' ? { ...column, top: <InlineCreateForm label="New card" placeholder="Add a card" onCreate={addCard} compact /> } : column);
  const headed = withHeads(columns, heads);
  const withHeader = slots ? headed.map(withSlots) : headed;
  const withDrop = dropOnlyDone ? withHeader.map((column) => (column.id === 'done' ? { ...column, cards: [], dropOnly: true } : column)) : withHeader;
  const shown = addForm ? withDrop.map(withForm) : withDrop;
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
