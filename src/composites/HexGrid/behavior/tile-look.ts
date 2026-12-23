/* @layer renderer-components @kind logic */
import type { VirtualGridTileProps } from '../../VirtualGrid';
import { CELL_CLASS, ROW_LABEL_CLASS } from '../HexGrid.constants';
import type { HexLook, HexTile } from '../HexGrid.type';
import { tileFlags } from './tile-flags';

const tileLook = ({ offset }: HexTile, look: HexLook): VirtualGridTileProps => {
  if (offset === null) return { className: ROW_LABEL_CLASS };
  const tint = look.tintOf?.(offset) ?? null;
  return {
    className: CELL_CLASS,
    data: { ...(tint === null ? {} : { tint }), ...tileFlags(offset, look) },
  };
};

export { tileLook };
