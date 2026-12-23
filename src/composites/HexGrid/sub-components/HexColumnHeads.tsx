/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { COLUMN_HEADS } from '../HexGrid.constants';

const HexColumnHeads = () => (
  <Box className="hex-grid__heads" aria-hidden="true">
    <Box className="hex-grid__head" />
    {COLUMN_HEADS.map((head) => <Box key={head} className="hex-grid__head">{head}</Box>)}
  </Box>
);

export { HexColumnHeads };
