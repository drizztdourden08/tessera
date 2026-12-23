/* @layer renderer-components @kind types */
import type { VirtualGridCellBind } from '../VirtualGrid';

type HexTint = 'amber' | 'blue' | 'cyan' | 'green' | 'lime' | 'orange' | 'pink' | 'rose' | 'teal' | 'violet';

interface HexLegendEntry {
  tint: HexTint;
  label: string;
}

interface HexLegendProps {
  label: string;
  entries: readonly HexLegendEntry[];
  changedLabel?: string;
}

interface HexGridProps {
  label: string;
  bytes: Uint8Array;
  base?: Uint8Array;
  tintOf?: (offset: number) => HexTint | null;
  dimmed?: (offset: number) => boolean;
  locked?: (offset: number) => boolean;
  marked?: ReadonlySet<number>;
  selected: number | null;
  readOnly?: boolean;
  onSelect: (offset: number) => void;
  onEdit: (offset: number, value: number) => void;
}

interface HexTile {
  key: string;
  row: number;
  offset: number | null;
}

interface PendingDigit {
  offset: number;
  high: number;
}

interface HexLook {
  bytes: Uint8Array;
  base?: Uint8Array;
  tintOf?: (offset: number) => HexTint | null;
  dimmed?: (offset: number) => boolean;
  locked?: (offset: number) => boolean;
  marked?: ReadonlySet<number>;
  selected: number | null;
}

interface HexTypingInput {
  readOnly: boolean;
  locked?: (offset: number) => boolean;
  onEdit: (offset: number, value: number) => void;
}

interface HexKey {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
}

interface HexByteTileProps {
  cell: VirtualGridCellBind;
  offset: number;
  text: string;
  picked: boolean;
  fixed: boolean;
  onSelect: (offset: number) => void;
  onType: (offset: number, event: HexKey) => boolean;
}

export type {
  HexByteTileProps, HexGridProps, HexKey, HexLegendEntry, HexLegendProps, HexLook, HexTile, HexTint, HexTypingInput, PendingDigit,
};
