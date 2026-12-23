/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'The bits of one byte or one word as named cells, the highest first, where a press flips one bit.',
  useWhen: [
    'The user reads or edits a value bit by bit and each bit can be named.',
    'The bits that changed since a saved copy have to stand out while the user edits.',
  ],
  avoidWhen: [
    { case: 'A few on and off settings with no bit position to show.', use: 'Toggle' },
    { case: 'A whole block of bytes, edited as hex pairs.', use: 'HexGrid' },
  ],
  rules: [
    'bits is the width of the value: 8 for a byte, 16 for a word.',
    'Pass value and base, the same value before the edits: a bit that differs from base is underlined.',
    'labelOf names a bit from its mask; what a bit means belongs to the caller.',
    'owned marks the bits that carry a name of their own, so they read apart from the generic ones.',
    'onToggle receives the mask of the pressed bit; the grid never changes the value itself.',
    'readOnly disables every cell.',
  ],
  a11y: [
    'The cells are buttons in one group named by label; each says whether its bit is set.',
    'A cell reads its mask, then the name of the bit.',
  ],
  tree: {
    path: ['data', 'the bits of a byte or a word as named cells'],
    rule: 'BitGrid shows each bit of a value as a named cell, the highest first, and a press flips it.',
  },
  example: `import { BitGrid } from '@drizztdourden08/tessera';

const Bits = ({ value, base, flip }: { value: number; base: number; flip: (mask: number) => void }) => (
  <BitGrid label="Bits" bits={8} value={value} base={base} labelOf={(mask) => String(mask)} onToggle={flip} />
);
`,
  propsHash: '6e7b5718f055e1eb',
} satisfies ComponentUsage;

export { usage };
