/* @layer renderer-components @kind logic */
import { HEX_RADIX, NIBBLE_BITS } from '../BitGrid.constants';

const maskText = (mask: number, bits: number): string => mask.toString(HEX_RADIX).toUpperCase().padStart(Math.ceil(bits / NIBBLE_BITS), '0');

export { maskText };
