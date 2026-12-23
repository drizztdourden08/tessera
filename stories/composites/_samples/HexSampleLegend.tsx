/* @layer stories @kind component */
import { HexLegend } from '../../../src/composites';
import { HEX_SAMPLE_LEGEND } from './hex-grid-samples.constants';

interface HexSampleLegendProps {
  tinted: boolean;
  edited: boolean;
}

const HexSampleLegend = ({ tinted, edited }: HexSampleLegendProps) => {
  if (!tinted && !edited) return null;
  return <HexLegend label="Byte colours" entries={tinted ? HEX_SAMPLE_LEGEND : []} changedLabel={edited ? 'Changed' : undefined} />;
};

export { HexSampleLegend };
