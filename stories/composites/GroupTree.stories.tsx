/* @layer stories @kind story */
import { useState } from 'react';
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import type { PlaygroundArgTypes, PlaygroundStory } from '../_template/controls/playground.type';
import { GroupTree } from '../../src/composites';
import type { TreeNode } from '../../src/composites';
import { Box, Icon, Span, Text } from '../../src/primitives';
import { overviewStory } from '../_template/overview-story';
import { STATE } from '../_template/states/states.constants';
import type { StateProps } from '../_template/states/states.type';
import { EMPTY_TREE, FLAT_TREE, SERVER_TREE } from './_samples/sessions';
import type { SamplePlayer } from './_samples/sessions';
import './GroupTree.stories.css';

type TreeArgs = {
  expandToDepth: number;
  showCounts: boolean;
  icons: boolean;
  emptyLabel: string;
};

const withIcons = (node: TreeNode<SamplePlayer>, depth = 0): TreeNode<SamplePlayer> => ({
  ...node,
  icon: depth === 1 ? <Icon name="server" /> : <Icon name="layers" />,
  meta: depth === 1 ? node.meta : undefined,
  children: node.children.map((child) => withIcons(child, depth + 1)),
});

const ICON_TREE = withIcons(SERVER_TREE);

const playerKey = (player: SamplePlayer): string => `slot-${player.slot}`;
const playerIcon = () => <Icon name="user" />;

const renderPlayer = (player: SamplePlayer) => (
  <>
    <Span>{player.name}</Span>
    <Span tone="muted" className="group-tree-story__aside">{`${player.game}, ${player.checks} checks`}</Span>
  </>
);

const TreeDemo = (props: TreeArgs & { root: TreeNode<SamplePlayer> }) => {
  const { root, expandToDepth, showCounts, icons, emptyLabel } = props;
  const [selected, setSelected] = useState<string | null>(null);
  const [opened, setOpened] = useState<string | null>(null);
  return (
    <Box className="story-column group-tree-story">
      <GroupTree
        key={expandToDepth}
        root={icons ? root : SERVER_TREE}
        getItemKey={playerKey}
        renderItem={renderPlayer}
        itemIcon={icons ? playerIcon : undefined}
        selectedKey={selected}
        onSelect={(key) => setSelected(key)}
        onActivate={(player) => setOpened(player.name)}
        expandToDepth={expandToDepth}
        showCounts={showCounts}
        label="Players by server"
        emptyLabel={emptyLabel}
      />
      <Text className="story-label">{opened ? `Opened ${opened}` : `Selected: ${selected ?? 'none'}`}</Text>
    </Box>
  );
};

const ControlledDemo = () => {
  const [open, setOpen] = useState<readonly string[]>(['eu-west-2']);
  return (
    <Box className="story-column group-tree-story">
      <Text className="story-label">Open: {open.join(', ') || 'none'}</Text>
      <GroupTree
        root={ICON_TREE}
        getItemKey={playerKey}
        renderItem={renderPlayer}
        itemIcon={playerIcon}
        expandedKeys={open}
        onExpandedChange={setOpen}
        label="Players by server"
      />
    </Box>
  );
};

const ARGS: Partial<TreeArgs> = { expandToDepth: 2, showCounts: true, icons: true, emptyLabel: 'No players in this session yet.' };

const ARG_TYPES: PlaygroundArgTypes<TreeArgs> = {
    icons: { group: 'Content', control: 'boolean', description: 'Icons per group and per item' },
    emptyLabel: { group: 'Content', control: 'text' },
    showCounts: { group: 'Appearance', control: 'boolean', description: 'Item count on each group' },
    expandToDepth: { group: 'Behaviour', control: 'number', description: 'Levels open on mount' },
  };

const meta = {
  title: 'Composites · Lists/GroupTree',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<TreeArgs>;

const Playground = {
  name: 'Playground',
  args: ARGS,
  argTypes: ARG_TYPES,
  render: (args) => <TreeDemo {...args} root={ICON_TREE} />,
} satisfies PlaygroundStory<TreeArgs>;

const FullyExpanded = {
  name: 'Players by server and session',
  render: () => <TreeDemo expandToDepth={2} showCounts icons emptyLabel="" root={ICON_TREE} />,
} satisfies StoryLiteStoryDefinition<TreeArgs>;

const Flat = {
  name: 'No groups',
  render: () => <TreeDemo expandToDepth={0} showCounts icons emptyLabel="" root={FLAT_TREE} />,
} satisfies StoryLiteStoryDefinition<TreeArgs>;

const LONG_LABELS = [
  { label: 'Bottom of the Western Reach league ladder', meta: 'eu-west-2, 2 sessions, last played yesterday' },
  { label: 'Top of the Northern Marches casual ladder', meta: 'us-east-1, 1 session, last played today' },
];

const LONG_TREE: TreeNode<SamplePlayer> = {
  ...ICON_TREE,
  children: ICON_TREE.children.slice(0, LONG_LABELS.length).map((child, index) => ({ ...child, ...LONG_LABELS[index] })),
};

const LongLabels = {
  name: 'Meta below long labels',
  render: () => (
    <Box className="group-tree-story group-tree-story--narrow">
      <GroupTree
        root={LONG_TREE}
        getItemKey={playerKey}
        renderItem={renderPlayer}
        itemIcon={playerIcon}
        metaPlacement="below"
        rowSize="tall"
        label="Players by server"
      />
    </Box>
  ),
} satisfies StoryLiteStoryDefinition<TreeArgs>;

const Controlled = {
  name: 'Controlled expansion',
  render: () => <ControlledDemo />,
} satisfies StoryLiteStoryDefinition<TreeArgs>;

const STATE_TREE: TreeNode<SamplePlayer> = { ...ICON_TREE, children: ICON_TREE.children.slice(1) };

const renderState = (props: StateProps) => (
  <Box className="group-tree-story">
    <GroupTree
      root={props.empty === true ? EMPTY_TREE : STATE_TREE}
      getItemKey={playerKey}
      renderItem={renderPlayer}
      itemIcon={playerIcon}
      selectedKey={props.selected === true ? 'slot-3' : null}
      expandToDepth={props.open === true || props.selected === true ? 2 : 0}
      label="Players by server"
      emptyLabel="No players in this session yet."
    />
  </Box>
);

const CODE = `import { GroupTree } from '@drizztdourden08/tessera';

<GroupTree
  root={serverTree}
  getItemKey={(player) => player.id}
  renderItem={(player) => player.name}
  itemIcon={() => <Icon name="user" />}
  selectedKey={selectedId}
  onSelect={(key) => setSelectedId(key)}
  onActivate={(player) => openPlayer(player)}
  expandToDepth={1}
  label="Players by server"
/>`;

const Overview = overviewStory({
  component: 'GroupTree',
  description: 'A tree of groups that open and close, with the items as leaves, to browse a long list sorted into groups.',
  points: [
    'Give it a `root` node; each node holds its child groups and its `items`.',
    'Each group shows an icon and a count, and a guide line runs down each level.',
    'Arrows move, [[Right]] opens, [[Left]] closes or goes up, [[Home]] and [[End]] jump, [[Enter]] selects.',
    '`expandToDepth` opens the top levels on mount.',
    '`metaPlacement="below"` with a taller `rowSize` puts the meta under a long label.',
    '`expandedKeys` with `onExpandedChange` lets the caller own which groups are open.',
  ],
  playground: Playground,
  variants: [FullyExpanded, Flat, LongLabels, Controlled],
  states: {
    render: renderState,
    list: [
      STATE.idle,
      { ...STATE.hover, target: '.tree__row' },
      { ...STATE.focus, target: '.tree__row' },
      { ...STATE.open, name: 'Expanded' },
      STATE.selected,
      { name: 'Empty', props: { empty: true } },
    ],
  },
  code: CODE,
});

export default meta;
export { Controlled, Flat, FullyExpanded, LongLabels, Overview, Playground };
