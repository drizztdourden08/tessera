/* @layer stories @kind component */
import { InlineCreateForm } from '../../../src/composites';
import { Badge, Button } from '../../../src/primitives';
import { TASK_COLUMNS } from './kanban-board.constants';
import { withHeads } from './kanban-heads';
import type { KanbanDemoProps, TaskColumn } from './kanban-board.type';

type DemoColumnOptions = Pick<KanbanDemoProps, 'slots' | 'addForm' | 'heads' | 'dropOnlyDone'>;

const withSlots = (column: TaskColumn): TaskColumn => {
  if (column.id === 'todo') {
    return { ...column, badge: <Badge variant="inline" value="quiet" color="info" />, action: <Button size="xs" variant="ghost">Add</Button> };
  }
  return column.id === 'doing' ? { ...column, action: <Button size="xs" variant="ghost">Add</Button> } : column;
};

const withForm = (addCard: (title: string) => void) => (column: TaskColumn): TaskColumn =>
  column.id === 'todo' ? { ...column, top: <InlineCreateForm label="New card" placeholder="Add a card" onCreate={addCard} compact /> } : column;

const withDropOnly = (column: TaskColumn): TaskColumn => (column.id === 'done' ? { ...column, cards: [], dropOnly: true } : column);

const initialColumns = (emptyReview: boolean): TaskColumn[] => TASK_COLUMNS.map((column) => (emptyReview && column.id === 'review' ? { ...column, cards: [] } : column));

const demoColumns = (columns: TaskColumn[], { slots, addForm, heads, dropOnlyDone }: DemoColumnOptions, addCard: (title: string) => void): TaskColumn[] => {
  const headed = withHeads(columns, heads);
  const withHeader = slots ? headed.map(withSlots) : headed;
  const withDrop = dropOnlyDone ? withHeader.map(withDropOnly) : withHeader;
  return addForm ? withDrop.map(withForm(addCard)) : withDrop;
};

export { demoColumns, initialColumns };
