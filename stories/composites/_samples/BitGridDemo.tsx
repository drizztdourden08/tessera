/* @layer stories @kind component */
import { useState } from 'react';
import { BitGrid } from '../../../src/composites';
import { BIT_SAMPLE_BASE, BIT_SAMPLE_EDITED, BIT_SAMPLE_NAMES } from './bit-grid-samples.constants';

interface BitGridDemoProps {
  wide?: boolean;
  edited?: boolean;
  owned?: boolean;
  readOnly?: boolean;
}

const nameOf = (mask: number): string => BIT_SAMPLE_NAMES[mask] ?? 'Unused';

const isNamed = (mask: number): boolean => mask in BIT_SAMPLE_NAMES;

const BitGridDemo = ({ wide = false, edited = false, owned = false, readOnly = false }: BitGridDemoProps) => {
  const [value, setValue] = useState(edited ? BIT_SAMPLE_EDITED : BIT_SAMPLE_BASE);
  return (
    <BitGrid
      label="Room flags"
      bits={wide ? 16 : 8}
      value={value}
      base={BIT_SAMPLE_BASE}
      readOnly={readOnly}
      labelOf={nameOf}
      owned={owned ? isNamed : undefined}
      onToggle={(mask) => setValue((now) => now ^ mask)}
    />
  );
};

export { BitGridDemo };
