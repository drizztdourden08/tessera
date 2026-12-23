/* @layer stories @kind story */
import type { StoryLiteStoryDefinition } from '@storylite/storylite';
import { WindowTitleBar } from '../../../src/composites';
import { Box } from '../../../src/primitives';
import { brandLogoUri } from './brand-logo';
import { buildTitleMenu } from './data-title-menu';
import { titleBarActions } from './title-bar-actions';

const ignore = (): void => undefined;

const Resizable = {
  name: 'Drag the corner to watch the items slide',
  render: () => (
    <Box className="window-title-bar-story__resizable">
      <WindowTitleBar title="Brock Demo" logo={brandLogoUri('brock')} menu={buildTitleMenu(ignore, false)} actions={titleBarActions(ignore)} onControl={ignore} />
    </Box>
  ),
} satisfies StoryLiteStoryDefinition;

export { Resizable };
