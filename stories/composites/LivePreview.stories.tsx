/* @layer stories @kind story */
import type { StoryLiteMeta, StoryLiteStoryDefinition } from '@storylite/storylite';
import type { PlaygroundArgTypes, PlaygroundStory } from '../_template/controls/playground.type';
import { LivePreview } from '../../src/composites';
import { Box } from '../../src/primitives';
import { overviewStory } from '../_template/overview-story';
import { PREVIEW_PAGE } from './_samples/preview-page.constants';
import './LivePreview.stories.css';

type LivePreviewArgs = {
  checker: boolean;
};

const ARGS: Partial<LivePreviewArgs> = { checker: true };

const ARG_TYPES: PlaygroundArgTypes<LivePreviewArgs> = {
  checker: { group: 'Content', control: 'boolean' },
};

const meta = {
  title: 'Composites · Content/LivePreview',
  parameters: { renderer: 'react' },
} satisfies StoryLiteMeta<LivePreviewArgs>;

const Playground = {
  name: 'Playground',
  args: ARGS,
  argTypes: ARG_TYPES,
  render: (args) => (
    <Box className="live-preview-demo">
      <LivePreview src={PREVIEW_PAGE} title="Sample overlay" width={1920} height={1080} checker={args.checker} />
    </Box>
  ),
} satisfies PlaygroundStory<LivePreviewArgs>;

const NoPage = {
  name: 'No page',
  render: () => (
    <Box className="live-preview-demo">
      <LivePreview src="" title="Sample overlay" width={1920} height={1080} checker />
    </Box>
  ),
} satisfies StoryLiteStoryDefinition<LivePreviewArgs>;

const Overview = overviewStory({
  component: 'LivePreview',
  description: 'A live web page drawn at its own page size and scaled down to fit its box.',
  points: [
    '`width` and `height` are the page size, such as 1920 by 1080; the preview keeps that ratio.',
    'It never draws the page larger than its own size.',
    '`checker` draws a checker ground behind see-through pages.',
    'It shows a loading label until the page loads, and an error for an empty `src`.',
  ],
  instead: '`WebFrame` for a page that lays itself out at the size of its box.',
  playground: Playground,
  variants: [NoPage],
});

export default meta;
export { NoPage, Overview, Playground };
