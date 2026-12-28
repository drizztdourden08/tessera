/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'A live web page drawn at its own page size and scaled down to fit the width of its box.',
  useWhen: [
    'A screen shows what a page of a fixed size looks like, such as a 1920 by 1080 stream overlay in a settings pane.',
    'The user should see the page live while they change its settings.',
  ],
  avoidWhen: [
    { case: 'The page should lay itself out for the size of the box.', use: 'WebFrame' },
    { case: 'A still picture is enough.', use: 'Image' },
  ],
  rules: [
    'Pass width and height as the page size the page is made for, not the size on screen.',
    'It takes the width of its parent and keeps the ratio of the page; it never draws the page larger than its own size.',
    'Set checker for a page with see-through areas, so they read as empty.',
    'A new src loads afresh and shows the loading state again. An empty src shows the error state.',
  ],
  a11y: [
    'The title is required and names the frame for a screen reader.',
    'Loading is a status with a visible label, and the error sentence is an alert.',
  ],
  tree: {
    path: ['data', 'a web page in a frame', 'at its own page size, scaled to fit'],
    rule: 'LivePreview keeps the page at one fixed size and scales it; WebFrame lays it out at the size of the box.',
  },
  example: `import { LivePreview } from '@drizztdourden08/tessera';

const OverlayPreview = ({ url }: { url: string }) => (
  <LivePreview src={url} title="Stream overlay" width={1920} height={1080} checker />
);
`,
  propsHash: '6e372917000d2c89',
} satisfies ComponentUsage;

export { usage };
