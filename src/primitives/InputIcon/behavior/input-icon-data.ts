/* @layer renderer-components @kind logic */
import type { IconifyIcon } from '@iconify/types';
import { INPUT_ICON_GRID, INPUT_ICONS } from '../InputIcon.constants';
import type { InputIconEntry, InputIconPicture } from '../InputIcon.type';
import { gildDpadArm } from './gild-dpad-arm';
import { INPUT_ICON_DATA } from './input-icon-data.constants';
import { isInputIconName } from './is-input-icon-name';

const toIcon = (entry: InputIconEntry): IconifyIcon =>
  (typeof entry === 'string' ? { body: entry, width: INPUT_ICON_GRID, height: INPUT_ICON_GRID } : { ...entry });

const inputIconData = (source: InputIconPicture): IconifyIcon | null => {
  const { family, name, arm } = source;
  if (!isInputIconName(family, name)) return null;
  const gold = arm === 'gold' && name.startsWith('dpad-');
  const key = `${family}/${name}${gold ? '/gold' : ''}`;
  const known = INPUT_ICON_DATA.get(key);
  if (known) return known;
  const set: Readonly<Record<string, InputIconEntry>> = INPUT_ICONS[family];
  const entry = set[name];
  if (entry === undefined) return null;
  const icon = gold ? gildDpadArm(toIcon(entry)) : toIcon(entry);
  INPUT_ICON_DATA.set(key, icon);
  return icon;
};

export { inputIconData };
