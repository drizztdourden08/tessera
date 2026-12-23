/* @layer renderer-components @kind logic */
import { FLAG_ON } from '../HexGrid.constants';
import type { HexLook } from '../HexGrid.type';

const flag = (name: string, on: boolean): Record<string, string> => (on ? { [name]: FLAG_ON } : {});

const asks = (test: ((offset: number) => boolean) | undefined, offset: number): boolean => test?.(offset) ?? false;

const tileFlags = (offset: number, { bytes, base, dimmed, locked, marked, selected }: HexLook): Record<string, string> => ({
  ...flag('changed', base !== undefined && base[offset] !== bytes[offset]),
  ...flag('picked', selected === offset),
  ...flag('dim', asks(dimmed, offset)),
  ...flag('marked', marked?.has(offset) ?? false),
  ...flag('locked', asks(locked, offset)),
});

export { tileFlags };
