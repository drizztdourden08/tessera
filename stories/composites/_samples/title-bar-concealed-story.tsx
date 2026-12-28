/* @layer stories @kind story */
import type { StoryLiteStoryDefinition } from '@storylite/storylite';
import { WindowTitleBar } from '../../../src/composites';
import { Box, Text } from '../../../src/primitives';
import { brandLogoUri } from './brand-logo';
import { buildTitleMenu } from './data-title-menu';

const ignore = (): void => undefined;

const ConcealedCue = {
  name: 'Concealed bar with its cue at the top edge',
  render: () => (
    <Box className="story-frame window-title-bar-story__frame">
      <WindowTitleBar title="Brock Demo" logo={brandLogoUri('brock')} menu={buildTitleMenu(ignore, false)} onControl={ignore} concealed />
      <Box className="window-title-bar-story__body">
        <Text variant="caption">The handle at the top edge says how to show the bar. It fades while the bar peeks. Move the pointer anywhere to see the thin strip drop at the top.</Text>
      </Box>
    </Box>
  ),
} satisfies StoryLiteStoryDefinition;

export { ConcealedCue };
