/* @layer stories @kind constants */
import type { HexLegendEntry } from '../../../src/composites';

const HEX_SAMPLE_BASE = Uint8Array.from({ length: 512 }, (_, offset) => (offset * 37) % 256);

const HEX_SAMPLE_EDITED = HEX_SAMPLE_BASE.map((value, offset) => (offset % 23 === 4 ? (value + 1) % 256 : value));

const HEX_SAMPLE_MARKED: ReadonlySet<number> = new Set([20, 21, 70]);

const HEX_SAMPLE_LEGEND: readonly HexLegendEntry[] = [
  { tint: 'blue', label: 'Header' },
  { tint: 'green', label: 'Name' },
  { tint: 'violet', label: 'Checksum' },
];

export { HEX_SAMPLE_BASE, HEX_SAMPLE_EDITED, HEX_SAMPLE_LEGEND, HEX_SAMPLE_MARKED };
