/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import type { HexByteTileProps } from '../HexGrid.type';

const HexByteTile = ({ cell, offset, text, picked, fixed, onSelect, onType }: HexByteTileProps) => (
  <Box
    {...cell}
    aria-selected={picked}
    aria-readonly={fixed}
    onClick={() => onSelect(offset)}
    onKeyDown={(event) => {
      if (!onType(offset, event)) cell.onKeyDown(event);
    }}
  >
    {text}
  </Box>
);

export { HexByteTile };
