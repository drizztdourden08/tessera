/* @layer stories @kind component */
import { useState } from 'react';
import { HexGrid } from '../../../src/composites';
import { Box } from '../../../src/primitives';
import { HEX_SAMPLE_BASE, HEX_SAMPLE_EDITED } from './hex-grid-samples.constants';
import { hexSampleLook } from './hex-sample-look';
import { HexSampleLegend } from './HexSampleLegend';

interface HexGridDemoProps {
  tinted?: boolean;
  edited?: boolean;
  restricted?: boolean;
  readOnly?: boolean;
}

const HexGridDemo = ({ tinted = false, edited = false, restricted = false, readOnly = false }: HexGridDemoProps) => {
  const [bytes, setBytes] = useState(() => (edited ? HEX_SAMPLE_EDITED : HEX_SAMPLE_BASE).slice());
  const [selected, setSelected] = useState<number | null>(0);
  const edit = (offset: number, value: number) => setBytes((now) => now.map((byte, at) => (at === offset ? value : byte)));
  return (
    <Box className="hex-grid-story">
      <HexSampleLegend tinted={tinted} edited={edited} />
      <Box className="hex-grid-story__frame">
        <HexGrid
          label="Bytes"
          bytes={bytes}
          {...hexSampleLook({ tinted, edited, restricted })}
          selected={selected}
          readOnly={readOnly}
          onSelect={setSelected}
          onEdit={edit}
        />
      </Box>
    </Box>
  );
};

export { HexGridDemo };
