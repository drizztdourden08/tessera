/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { Box } from '../../primitives/Box';
import { Pressable } from '../../primitives/Pressable';
import { bitMasks } from './behavior/bit-masks';
import { maskText } from './behavior/mask-text';
import type { BitGridProps } from './BitGrid.type';
import './BitGrid.css';

const BitGrid = ({ label, bits, value, base, readOnly = false, labelOf, owned, onToggle }: BitGridProps) => {
  const masks = useMemo(() => bitMasks(bits), [bits]);

  return (
    <Box className="bit-grid" role="group" aria-label={label}>
      {masks.map((mask) => (
        <Pressable
          key={mask}
          className="bit-grid__cell"
          aria-pressed={(value & mask) !== 0}
          disabled={readOnly}
          data-changed={((value ^ base) & mask) !== 0 || undefined}
          data-owned={owned?.(mask) === true || undefined}
          onClick={() => onToggle(mask)}
        >
          <Box as="span" className="bit-grid__mask">{maskText(mask, bits)}</Box>
          <Box as="span" className="bit-grid__name">{labelOf(mask)}</Box>
        </Pressable>
      ))}
    </Box>
  );
};

export { BitGrid };
