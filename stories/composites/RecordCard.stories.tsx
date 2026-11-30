/* @layer stories @kind story */
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import type { RecordCardDensity } from '../../src/composites';
import type { PlaygroundArgTypes, PlaygroundStory } from '../_template/controls/playground.type';
import { overviewStory } from '../_template/overview-story';
import { RecordCardDemo } from './_samples/RecordCardDemo';
import { RecordCardGrid } from './_samples/RecordCardGrid';
import { RecordCardCompactList } from './_samples/RecordCardCompactList';
import { RecordCardList } from './_samples/RecordCardList';
import './RecordCard.stories.css';

type RecordCardArgs = {
  density: RecordCardDensity;
  open: boolean;
};

const ARGS: Partial<RecordCardArgs> = { density: 'card', open: false };

const ARG_TYPES: PlaygroundArgTypes<RecordCardArgs> = {
  density: { group: 'Appearance', control: 'select', options: ['card', 'row', 'compact'], description: 'Row is one compact line; card has the card padding; compact is two fixed lines with no body.' },
  open: { group: 'Behaviour', control: 'boolean', description: 'Shows the body. Needs children, or there is nothing to open.' },
};

const meta = {
  title: 'Composites · Data views/RecordCard',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<RecordCardArgs>;

const Playground = {
  name: 'Playground',
  args: ARGS,
  argTypes: ARG_TYPES,
  render: (args) => <RecordCardDemo density={args.density} open={args.open} />,
} satisfies PlaygroundStory<RecordCardArgs>;

const Folded = {
  name: 'Folded: the title, code, content and menu on one line',
  render: () => <RecordCardDemo />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Open = {
  name: 'Open: the header keeps its content and the title moves above the body',
  render: () => <RecordCardDemo defaultOpen />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Brand = {
  name: 'With a BrandMark as the icon',
  render: () => <RecordCardDemo brand />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Rows = {
  name: 'Row density: a list of three',
  render: () => <RecordCardList />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Compact = {
  name: 'Compact density: two fixed lines, long text slides',
  render: () => <RecordCardCompactList />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Fill = {
  name: 'fill: three open cards in a grid row share one height',
  render: () => <RecordCardGrid />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const ChevronOnIcon = {
  name: 'chevronOnIcon: the icon turns into the fold chevron on hover',
  render: () => <RecordCardDemo chevronOnIcon />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Controlled = {
  name: 'Controlled: open and onOpenChange, with a button outside',
  render: () => <RecordCardDemo controlled />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const MenuOnHover = {
  name: 'menuOnHover: the menu shows on hover or focus, and always on touch',
  render: () => <RecordCardDemo menuOnHover />,
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const Tinted = {
  name: 'tint: a subtle tag colour on the card surface, here on the compact density',
  render: () => (
    <>
      <RecordCardDemo tint="rose" />
      <RecordCardDemo density="compact" tint="violet" />
    </>
  ),
} satisfies StoryLiteStoryDefinition<RecordCardArgs>;

const CODE = `import { RecordCard } from '@drizztdourden08/tessera';

<RecordCard
  title="Fix the login redirect"
  icon={<TypeMark icon="bug" label="Bug" tone="danger" />}
  code="ARG-12"
  content={<Badge variant="inline" value="Open" color="info" />}
  menu={<ActionsMenu />}
>
  <Text>The redirect drops the return path after sign in.</Text>
</RecordCard>
<RecordCard title="Rename the export dialog" density="row" open={open} onOpenChange={setOpen}>
  <Text>The name should say what is exported.</Text>
</RecordCard>`;

const Overview = overviewStory({
  component: 'RecordCard',
  description: 'The one card every item of a list uses. Folded it is a single line; open it shows the title and the body.',
  points: [
    'Header slots in order: chevron, `icon`, `code`, the title, then `content` and `menu` at the end.',
    'The chevron shows only when there are children, and a click on the header toggles it, not the menu.',
    'Folded, the title is in the header; open, it moves above the children. `open` with `onOpenChange` controls it.',
    '`density` is `card`, `row` for one line, or `compact` for two fixed lines with no body.',
    '`groupHeader` heads the fields in the open body with one overline line; `reserveMenu` keeps the menu space.',
    '`tint` takes a tag colour and gives the card a subtle tinted surface on every density.',
    '`fill` stretches the card to its grid cell, so a row of cards shares one height.',
  ],
  instead: '[Card] for a plain surface, [ItemCard] for a catalogue tile with media, [Disclosure] for a plain show or hide line.',
  playground: Playground,
  variants: [Folded, Open, Brand, Rows, Compact, Fill, ChevronOnIcon, Controlled, Tinted, MenuOnHover],
  code: CODE,
});

export default meta;
export { Brand, ChevronOnIcon, Compact, Controlled, Fill, Folded, Open, Overview, Playground, MenuOnHover, Rows, Tinted };
