/* @layer stories @kind story */
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import { overviewStory } from '../_template/overview-story';
import type { PlaygroundArgTypes, PlaygroundStory } from '../_template/controls/playground.type';
import { HexGridDemo } from './_samples/HexGridDemo';
import './HexGrid.stories.css';

type HexGridArgs = {
  tinted: boolean;
  edited: boolean;
  restricted: boolean;
  readOnly: boolean;
};

const ARGS: Partial<HexGridArgs> = { tinted: true, edited: true, restricted: false, readOnly: false };

const ARG_TYPES: PlaygroundArgTypes<HexGridArgs> = {
  tinted: { group: 'Content', control: 'boolean', description: 'Colour some bytes and show the legend.' },
  edited: { group: 'Content', control: 'boolean', description: 'Pass base, so changed bytes are underlined.' },
  restricted: { group: 'State', control: 'boolean', description: 'Lock the header, dim the padding and outline flagged bytes.' },
  readOnly: { group: 'State', control: 'boolean', description: 'Refuse typing on every byte.' },
};

const meta = {
  title: 'Composites · Lists/HexGrid',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<HexGridArgs>;

const Playground = {
  name: 'Playground',
  args: ARGS,
  argTypes: ARG_TYPES,
  render: (args) => <HexGridDemo key={String(args.edited)} {...args} />,
} satisfies PlaygroundStory<HexGridArgs>;

const Tints = {
  name: 'Tints with a legend',
  render: () => <HexGridDemo tinted />,
} satisfies StoryLiteStoryDefinition<HexGridArgs>;

const Edits = {
  name: 'Edits against base: type two hex digits on a byte',
  render: () => <HexGridDemo edited />,
} satisfies StoryLiteStoryDefinition<HexGridArgs>;

const Restricted = {
  name: 'Locked, dimmed and marked bytes',
  render: () => <HexGridDemo restricted />,
} satisfies StoryLiteStoryDefinition<HexGridArgs>;

const ReadOnly = {
  name: 'Read only',
  render: () => <HexGridDemo readOnly />,
} satisfies StoryLiteStoryDefinition<HexGridArgs>;

const CODE = `import { HexGrid, HexLegend } from '@drizztdourden08/tessera';

<HexLegend label="Byte colours" entries={[{ tint: 'blue', label: 'Header' }]} changedLabel="Changed" />

<HexGrid
  label="Bytes"
  bytes={bytes}
  base={saved}
  tintOf={(offset) => (offset < 16 ? 'blue' : null)}
  selected={selected}
  onSelect={setSelected}
  onEdit={(offset, value) => write(offset, value)}
/>`;

const Overview = overviewStory({
  component: 'HexGrid',
  description: 'Bytes as a grid of hex pairs, sixteen to a row, where a byte is picked and typed over.',
  points: [
    '`bytes`, `selected`, `onSelect` and `onEdit` drive it; only the rows in view are drawn.',
    'Two hex digits typed on a byte call `onEdit` once with the new value.',
    '`base` underlines the changed bytes; `tintOf` colours them and `HexLegend` names the colours.',
    '`locked` and `readOnly` refuse typing; `dimmed` draws faint; `marked` outlines flagged bytes.',
  ],
  instead: '[DataTable] for named values with a type and a unit.',
  playground: Playground,
  variants: [Tints, Edits, Restricted, ReadOnly],
  code: CODE,
});

export default meta;
export { Edits, Overview, Playground, ReadOnly, Restricted, Tints };
