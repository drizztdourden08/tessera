/* @layer stories @kind story */
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import { overviewStory } from '../_template/overview-story';
import type { PlaygroundArgTypes, PlaygroundStory } from '../_template/controls/playground.type';
import { BitGridDemo } from './_samples/BitGridDemo';

type BitGridArgs = {
  wide: boolean;
  edited: boolean;
  owned: boolean;
  readOnly: boolean;
};

const ARGS: Partial<BitGridArgs> = { wide: true, edited: true, owned: true, readOnly: false };

const ARG_TYPES: PlaygroundArgTypes<BitGridArgs> = {
  wide: { group: 'Content', control: 'boolean', description: 'Show a 16 bit word instead of a byte.' },
  edited: { group: 'Content', control: 'boolean', description: 'Start from an edited value, so changed bits are underlined.' },
  owned: { group: 'Content', control: 'boolean', description: 'Draw the bits with a name of their own in bold.' },
  readOnly: { group: 'State', control: 'boolean', description: 'Disable every cell.' },
};

const meta = {
  title: 'Composites · Lists/BitGrid',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<BitGridArgs>;

const Playground = {
  name: 'Playground',
  args: ARGS,
  argTypes: ARG_TYPES,
  render: (args) => <BitGridDemo key={String(args.edited)} {...args} />,
} satisfies PlaygroundStory<BitGridArgs>;

const Byte = {
  name: '8 bits',
  render: () => <BitGridDemo />,
} satisfies StoryLiteStoryDefinition<BitGridArgs>;

const Word = {
  name: '16 bits with names',
  render: () => <BitGridDemo wide />,
} satisfies StoryLiteStoryDefinition<BitGridArgs>;

const Changed = {
  name: 'Changed against base',
  render: () => <BitGridDemo wide edited />,
} satisfies StoryLiteStoryDefinition<BitGridArgs>;

const Owned = {
  name: 'Owned bits',
  render: () => <BitGridDemo wide owned />,
} satisfies StoryLiteStoryDefinition<BitGridArgs>;

const ReadOnly = {
  name: 'Read only',
  render: () => <BitGridDemo readOnly />,
} satisfies StoryLiteStoryDefinition<BitGridArgs>;

const CODE = `import { BitGrid } from '@drizztdourden08/tessera';

<BitGrid
  label="Room flags"
  bits={16}
  value={value}
  base={saved}
  labelOf={(mask) => names[mask] ?? 'Unused'}
  owned={(mask) => mask in names}
  onToggle={(mask) => setValue(value ^ mask)}
/>`;

const Overview = overviewStory({
  component: 'BitGrid',
  description: 'The bits of a byte or a word as named cells, the highest first, where a press flips one bit.',
  points: [
    '`bits` is 8 or 16; each cell shows its mask in hex over the name `labelOf` gives it.',
    'A press calls `onToggle` with the mask; the caller keeps the value.',
    'A bit that differs from `base` is underlined; `owned` draws named bits in bold.',
    '`readOnly` disables every cell.',
  ],
  instead: '[Toggle] for settings with no bit position; [HexGrid] for a whole block of bytes.',
  playground: Playground,
  variants: [Byte, Word, Changed, Owned, ReadOnly],
  code: CODE,
});

export default meta;
export { Byte, Changed, Overview, Owned, Playground, ReadOnly, Word };
