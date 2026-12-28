/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'A web page shown in a frame that fills its box.',
  useWhen: [
    'A screen shows another web page inside itself, at the size of the space it has, such as a help page or a local report.',
    'The page inside should lay itself out for the width of the box, as a narrow window would.',
  ],
  avoidWhen: [
    { case: 'The page is made for one fixed size and must be seen whole in a smaller box, such as a stream overlay.', use: 'LivePreview' },
    { case: 'The content is a video file or a stream.', use: 'Video' },
  ],
  rules: [
    'Give title a short name of the page; a screen reader reads it for the frame.',
    'Give the box a height, since the frame takes the size of its parent.',
    'Set sandbox for a page you do not trust; without it the page runs with all its rights.',
    'onLoad runs when the frame has loaded. A browser rarely reports a failed page, so onError is not a check that the page is healthy.',
  ],
  a11y: [
    'The title is required and is the accessible name of the frame.',
    'The page inside keeps its own focus order.',
  ],
  tree: {
    path: ['data', 'a web page in a frame', 'at the size of its box'],
    rule: 'WebFrame lays the page out at the size of the box; LivePreview draws it at its own size and scales it.',
  },
  example: `import { Box, WebFrame } from '@drizztdourden08/tessera';

const ReportPane = ({ url }: { url: string }) => (
  <Box className="report-pane">
    <WebFrame src={url} title="Run report" sandbox="allow-scripts" />
  </Box>
);
`,
  propsHash: 'b3cdd7d1d04fbe9d',
} satisfies ComponentUsage;

export { usage };
