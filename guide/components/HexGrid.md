# HexGrid

A block of bytes as hex pairs, sixteen to a row under column heads, drawn only where in view, where a byte is picked and typed over.

Import it from `@drizztdourden08/tessera`. It is also exported from `@drizztdourden08/tessera/composites`.

```tsx
import { HexGrid } from '@drizztdourden08/tessera';
```

The source is `src/composites/HexGrid/HexGrid.tsx`. Its gallery page is Composites · Lists/HexGrid (`#/story/composites-hexgrid--overview`).

## Where the questions lead here

What are you placing? Data. What data are you showing? A block of bytes as hex pairs, picked and typed over.

HexGrid shows bytes as hex pairs, sixteen to a row, and draws only the rows in view.

## Use it when

- The user reads or edits a file or a block of memory byte by byte.
- The bytes that changed since a saved copy have to stand out while the user edits.
- Groups of bytes carry a meaning that a colour and a legend can show.

## Use something else when

- Named values with a type and a unit. Use [DataTable](DataTable.md) instead.

## Rules

- Pass bytes and, to underline what changed, base: the same bytes before the edits.
- TintOf returns a tag colour for a byte or null; what a colour means belongs to the caller, so draw a HexLegend beside the grid.
- Selected is an offset; onSelect follows the click and the arrow keys.
- Two hex digits typed on a byte call onEdit once with the new value; the grid never changes bytes itself.
- Locked and readOnly refuse typing; dimmed draws a byte faint; marked outlines the bytes the caller flags.
- Pass label for the grid, and give HexLegend its label, entries and changedLabel; the grid holds no words of its own.
- Size the grid from its parent: it fills the height of its box and scrolls inside it.

## Accessibility

- The grid is a grid of cells with one tab stop; the arrows, Home, End and the page keys move between bytes.
- A picked byte says it is selected, and a byte that refuses typing says it is read only.

## Example

```tsx
import { HexGrid, HexLegend } from '@drizztdourden08/tessera';

interface BytesProps {
  bytes: Uint8Array;
  picked: number | null;
  pick: (offset: number) => void;
  edit: (offset: number, value: number) => void;
}

const Bytes = ({ bytes, picked, pick, edit }: BytesProps) => (
  <>
    <HexLegend label="Byte colours" entries={[{ tint: 'blue', label: 'Header' }]} changedLabel="Changed" />
    <HexGrid label="Bytes" bytes={bytes} tintOf={(offset) => (offset < 16 ? 'blue' : null)} selected={picked} onSelect={pick} onEdit={edit} />
  </>
);
```

## Props

- `label`: `string`.
- `bytes`: `Uint8Array`.
- `base` (optional): `Uint8Array`.
- `tintOf` (optional): `(offset: number) => HexTint | null`.
- `dimmed` (optional): `(offset: number) => boolean`.
- `locked` (optional): `(offset: number) => boolean`.
- `marked` (optional): `ReadonlySet<number>`.
- `selected`: `number | null`.
- `readOnly` (optional): `boolean`. Default `false`.
- `onSelect`: `(offset: number) => void`.
- `onEdit`: `(offset: number, value: number) => void`.

## Tokens

It draws on `--border-width-thick`, `--border-width-thin`, `--c-border-strong`, `--c-hairline`, `--c-primary`, `--c-primary-soft`, `--c-tag-amber`, `--c-tag-blue`, `--c-tag-cyan`, `--c-tag-green`, `--c-tag-lime`, `--c-tag-orange`, `--c-tag-pink`, `--c-tag-rose`, `--c-tag-teal`, `--c-tag-violet`, `--c-text`, `--c-text-dim`, `--c-text-faint`, `--c-warning`, `--font-mono`, `--opacity-muted`, `--size-12`, `--size-40`, `--space-md`, `--space-xs`, `--text-sm`, `--text-xs`, `--transition-fast`, `--weight-bold`.

## Also exported from this folder

`HexLegend`.
