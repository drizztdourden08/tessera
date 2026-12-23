/* @layer renderer-components @kind constants */

const HEX_COLUMNS = 16;

const TILE_COLUMNS = HEX_COLUMNS + 1;

const HEX_RADIX = 16;

const BYTE_DIGITS = 2;

const HIGH_DIGIT = 16;

const TILE_WIDTH = 'size-40';

const TILE_HEIGHT = 'size-24';

const CELL_CLASS = 'hex-grid__cell';

const ROW_LABEL_CLASS = 'hex-grid__row-label';

const PENDING_MARK = '_';

const FLAG_ON = 'true';

const HEX_DIGIT = /^[0-9a-f]$/i;

const COLUMN_HEADS: readonly string[] = Array.from({ length: HEX_COLUMNS }, (_, column) => (
  column.toString(HEX_RADIX).toUpperCase().padStart(BYTE_DIGITS, '0')
));

export {
  BYTE_DIGITS, CELL_CLASS, COLUMN_HEADS, FLAG_ON, HEX_COLUMNS, HEX_DIGIT, HEX_RADIX, HIGH_DIGIT, PENDING_MARK, ROW_LABEL_CLASS,
  TILE_COLUMNS, TILE_HEIGHT, TILE_WIDTH,
};
