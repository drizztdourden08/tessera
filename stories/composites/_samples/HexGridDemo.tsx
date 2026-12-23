/* @layer stories @kind component */
import { useState } from 'react';
import { HexGrid, HexLegend } from '../../../src/composites';
import { Box } from '../../../src/primitives';
import { HEX_SAMPLE_BASE, HEX_SAMPLE_EDITED, HEX_SAMPLE_LEGEND, HEX_SAMPLE_MARKED } from './hex-grid-samples.constants';
import { hexSampleTint } from './hex-sample-tint';

interface HexGridDemoProps {
  tinted?: boolean;
  edited?: boolean;
  restricted?: boolean;
  readOnly?: boolean;
}

const isHeader = (offset: number) => offset < 16;

const isPadding = (offset: number) => offset % 64 >= 48;

const HexGridDemo = ({ tinted = false, edited = false, restricted = false, readOnly = false }: HexGridDemoProps) => {
  const [bytes, setBytes] = useState(() => (edited ? HEX_SAMPLE_EDITED : HEX_SAMPLE_BASE).slice());
  const [selected, setSelected] = useState<number | null>(0);
  const edit = (offset: number, value: number) => setBytes((now) => now.map((byte, at) => (at === offset ? value : byte)));
  return (
    <Box className="hex-grid-story">
      {(tinted || edited) && <HexLegend label="Byte colours" entries={tinted ? HEX_SAMPLE_LEGEND : []} changedLabel={edited ? 'Changed' : undefined} />}
      <Box className="hex-grid-story__frame">
        <HexGrid
          label="Bytes"
          bytes={bytes}
          base={edited ? HEX_SAMPLE_BASE : undefined}
          tintOf={tinted ? hexSampleTint : undefined}
          locked={restricted ? isHeader : undefined}
          dimmed={restricted ? isPadding : undefined}
          marked={restricted ? HEX_SAMPLE_MARKED : undefined}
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
