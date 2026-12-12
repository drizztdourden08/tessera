/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { Span } from '../../../primitives/text-elements';
import type { GroupLabelProps } from './GroupLabel.type';

const GroupLabel = ({ label, meta }: GroupLabelProps) => (
  <Box className="group-tree__stack">
    <Span className="group-tree__title">{label}</Span>
    {meta != null && <Span tone="muted" className="group-tree__subline">{meta}</Span>}
  </Box>
);

export { GroupLabel };
