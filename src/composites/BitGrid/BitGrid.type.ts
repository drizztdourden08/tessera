/* @layer renderer-components @kind types */

interface BitGridProps {
  label: string;
  bits: 8 | 16;
  value: number;
  base: number;
  readOnly?: boolean;
  labelOf: (mask: number) => string;
  owned?: (mask: number) => boolean;
  onToggle: (mask: number) => void;
}

export type { BitGridProps };
