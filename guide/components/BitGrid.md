# BitGrid

The bits of one byte or one word as named cells, the highest first, where a press flips one bit.

Import it from `@drizztdourden08/tessera`. It is also exported from `@drizztdourden08/tessera/composites`.

```tsx
import { BitGrid } from '@drizztdourden08/tessera';
```

The source is `src/composites/BitGrid/BitGrid.tsx`. Its gallery page is Composites · Lists/BitGrid (`#/story/composites-bitgrid--overview`).

## Where the questions lead here

What are you placing? Data. What data are you showing? The bits of a byte or a word as named cells.

BitGrid shows each bit of a value as a named cell, the highest first, and a press flips it.

## Use it when

- The user reads or edits a value bit by bit and each bit can be named.
- The bits that changed since a saved copy have to stand out while the user edits.

## Use something else when

- A few on and off settings with no bit position to show. Use `Toggle` instead.
- A whole block of bytes, edited as hex pairs. Use [HexGrid](HexGrid.md) instead.

## Rules

- Bits is the width of the value: 8 for a byte, 16 for a word.
- Pass value and base, the same value before the edits: a bit that differs from base is underlined.
- LabelOf names a bit from its mask; what a bit means belongs to the caller.
- Owned marks the bits that carry a name of their own, so they read apart from the generic ones.
- OnToggle receives the mask of the pressed bit; the grid never changes the value itself.
- ReadOnly disables every cell.

## Accessibility

- The cells are buttons in one group named by label; each says whether its bit is set.
- A cell reads its mask, then the name of the bit.

## Example

```tsx
import { BitGrid } from '@drizztdourden08/tessera';

const Bits = ({ value, base, flip }: { value: number; base: number; flip: (mask: number) => void }) => (
  <BitGrid label="Bits" bits={8} value={value} base={base} labelOf={(mask) => String(mask)} onToggle={flip} />
);
```

## Props

- `label`: `string`.
- `bits`: `8 | 16`.
- `value`: `number`.
- `base`: `number`.
- `readOnly` (optional): `boolean`. Default `false`.
- `labelOf`: `(mask: number) => string`.
- `owned` (optional): `(mask: number) => boolean`.
- `onToggle`: `(mask: number) => void`.

## Tokens

It draws on `--border-width-thick`, `--border-width-thin`, `--c-border-strong`, `--c-hairline`, `--c-primary`, `--c-primary-soft`, `--c-text`, `--c-text-faint`, `--c-warning`, `--font-mono`, `--radius-sm`, `--size-128`, `--space-2xs`, `--space-sm`, `--space-xs`, `--text-sm`, `--text-xs`, `--transition-fast`, `--weight-bold`.
