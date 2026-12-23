/* @layer renderer-components @kind logic */

const bitMasks = (bits: number): number[] => Array.from({ length: bits }, (_, index) => 2 ** (bits - 1 - index));

export { bitMasks };
