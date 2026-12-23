/* @layer stories @kind logic */
import type { HexGridProps } from '../../../src/composites';
import { HEX_SAMPLE_BASE, HEX_SAMPLE_MARKED } from './hex-grid-samples.constants';
import { hexSampleTint } from './hex-sample-tint';

interface HexSampleChoice {
  tinted: boolean;
  edited: boolean;
  restricted: boolean;
}

type HexSampleLook = Pick<HexGridProps, 'base' | 'tintOf' | 'locked' | 'dimmed' | 'marked'>;

const isHeader = (offset: number) => offset < 16;

const isPadding = (offset: number) => offset % 64 >= 48;

const RESTRICTED: HexSampleLook = { locked: isHeader, dimmed: isPadding, marked: HEX_SAMPLE_MARKED };

const hexSampleLook = ({ tinted, edited, restricted }: HexSampleChoice): HexSampleLook => ({
  base: edited ? HEX_SAMPLE_BASE : undefined,
  tintOf: tinted ? hexSampleTint : undefined,
  ...(restricted ? RESTRICTED : {}),
});

export { hexSampleLook };
