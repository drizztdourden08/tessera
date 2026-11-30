/* @layer stories @kind story */
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import type { PlaygroundStory } from '../_template/controls/playground.type';
import { overviewStory } from '../_template/overview-story';
import type { StateProps } from '../_template/states/states.type';
import { KanbanDemo } from './_samples/KanbanDemo';
import { KanbanGroupDemo } from './_samples/KanbanGroupDemo';
import { KanbanRecordDemo } from './_samples/KanbanRecordDemo';
import { KANBAN_ARG_TYPES, KANBAN_ARGS, KANBAN_CODE } from './_samples/kanban-board.constants';
import type { FoldedColumn, KanbanArgs } from './_samples/kanban-board.type';
import './KanbanBoard.stories.css';

const meta = {
  title: 'Composites · Data views/KanbanBoard',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<KanbanArgs>;

const Playground = {
  name: 'Playground',
  args: KANBAN_ARGS,
  argTypes: KANBAN_ARG_TYPES,
  render: (args) => (
    <KanbanDemo key={`${args.folded}-${String(args.emptyReview)}`} width={args.width} columnWidth={args.columnWidth} folded={args.folded} emptyReview={args.emptyReview} slots={args.slots} addForm={args.addForm} edges={args.edges} columnHeight={args.columnHeight} grip={args.grip} foldable={args.foldable} stack={args.stack} heads={args.heads} />
  ),
} satisfies PlaygroundStory<KanbanArgs>;

const Live = {
  name: 'Four columns, live: drag a card, or press the arrow keys on its grip',
  render: () => <KanbanDemo />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const Folded = {
  name: 'Done folded to a rail with its title and count',
  render: () => <KanbanDemo folded="done" />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const Narrow = {
  name: 'In a narrow box the board scrolls sideways, each column on its own',
  render: () => <KanbanDemo width="narrow" />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const Fill = {
  name: 'Fill: the columns share the width; in a narrow box they keep a minimum and the board scrolls',
  render: () => (
    <>
      <KanbanDemo columnWidth="fill" />
      <KanbanDemo columnWidth="fill" width="narrow" />
    </>
  ),
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const Empty = {
  name: 'An empty column still takes a card',
  render: () => <KanbanDemo emptyReview />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const HeaderSlots = {
  name: 'Header slots: a badge and an Add button; the folded To do keeps its badge and drops Add',
  render: () => <KanbanDemo slots folded="todo" />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const AddForm = {
  name: 'An inline add form above the cards, in top; folding To do hides it',
  render: () => <KanbanDemo addForm />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const CardEdges = {
  name: 'cardEdgeTone: a danger edge on the cards that need the user',
  render: () => <KanbanDemo edges />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const RecordCards = {
  name: 'cardFrame none: each card is a RecordCard with one frame, its danger edge from cardEdgeTone',
  render: () => <KanbanRecordDemo />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const NodeHeads = {
  name: 'header: a node in the head, such as a parent record with its icon, code and link',
  render: () => <KanbanDemo heads slots />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const GroupAccent = {
  name: 'groupAccent: the epic frame and its bar take their own tag colour over the lane tint',
  render: () => <KanbanGroupDemo accent />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const GroupFold = {
  name: 'Group header: a RecordHeader whose chevron folds the group, in every column that holds it',
  render: () => <KanbanGroupDemo />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const GroupFoldControlled = {
  name: 'foldedGroups and onFoldedGroupsChange: the app holds which groups are folded; accent tints each column head',
  render: () => <KanbanGroupDemo controlled />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const FitHeight = {
  name: 'columnHeight fit: each column is as tall as its cards',
  render: () => <KanbanDemo columnHeight="fit" />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const NoGrip = {
  name: 'grip off: no drag grip; focus a card and press the arrow keys to move it',
  render: () => <KanbanDemo grip={false} />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const CardDrag = {
  name: 'cardDrag with grip off: drag a card from anywhere once the pointer moves a few pixels; a click still opens it',
  render: () => <KanbanDemo grip={false} cardDrag />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const DropOnly = {
  name: 'dropOnly: Done shows no cards and is only a drop zone; onDragStateChange reports the card held',
  render: () => <KanbanDemo grip={false} cardDrag dropOnlyDone />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const NoFold = {
  name: 'foldable off: no fold chevron on any column',
  render: () => <KanbanDemo foldable={false} />,
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const Stacked = {
  name: 'stack: under 420 px the columns stack top to bottom; wide, the board is unchanged',
  render: () => (
    <>
      <KanbanDemo stack />
      <KanbanDemo stack width="phone" />
    </>
  ),
} satisfies StoryLiteStoryDefinition<KanbanArgs>;

const FOLDS: readonly FoldedColumn[] = ['none', 'doing'];

const Overview = overviewStory({
  component: 'KanbanBoard',
  description: 'Cards in named columns, such as tasks by state, that the user drags or moves by keys within a column or to another one.',
  points: [
    'The app names the columns and owns the cards; `onMove` reports the card, where it was and where it went.',
    'Drag the grip, or press [[Up]] and [[Down]] to move within a column and [[Left]] and [[Right]] to change column.',
    'Each move is announced, and focus stays on the card, even in its new column.',
    'A head has the count, `badge`, `action`, a fold button and an optional `header` node in place of the title.',
    '`renderCard` draws a card; `cardEdgeTone` and `cardTint` colour it; `groupAccent` tints one group frame.',
    'Opt-in looks: `columnWidth="fill"`, `columnHeight="fit"`, `grip={false}` with `cardDrag`, `foldable={false}` and `stack`; `dropOnly` makes a column a drop zone.',
  ],
  instead: '[RowGrid] for one list edited in place, or [DataTable] for many records to sort and filter.',
  playground: Playground,
  variants: [Live, Fill, FitHeight, NoGrip, CardDrag, DropOnly, NoFold, Stacked, HeaderSlots, NodeHeads, GroupFold, GroupAccent, GroupFoldControlled, AddForm, CardEdges, RecordCards, Folded, Narrow, Empty],
  states: {
    render: (props: StateProps) => <KanbanDemo folded={(props.folded as FoldedColumn | undefined) ?? 'none'} />,
    list: FOLDS.map((folded) => ({ name: folded === 'none' ? 'all open' : 'one folded', props: { folded } })),
  },
  code: KANBAN_CODE,
});

export default meta;
export { AddForm, CardDrag, CardEdges, DropOnly, Empty, Fill, FitHeight, Folded, GroupAccent, GroupFold, GroupFoldControlled, HeaderSlots, Live, Narrow, NoFold, NoGrip, NodeHeads, Overview, Playground, RecordCards, Stacked };
