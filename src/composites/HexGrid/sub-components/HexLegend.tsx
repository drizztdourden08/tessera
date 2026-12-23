/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import type { HexLegendProps } from '../HexGrid.type';
import './HexLegend.css';

const HexLegend = ({ label, entries, changedLabel }: HexLegendProps) => (
  <Box as="ul" className="hex-legend" aria-label={label}>
    {entries.map(({ tint, label: words }) => (
      <Box as="li" key={tint} className="hex-legend__entry">
        <Box className="hex-legend__chip" data-tint={tint} aria-hidden="true" />
        {words}
      </Box>
    ))}
    {changedLabel !== undefined && (
      <Box as="li" className="hex-legend__entry">
        <Box className="hex-legend__chip" data-changed="true" aria-hidden="true" />
        {changedLabel}
      </Box>
    )}
  </Box>
);

export { HexLegend };
