/* @layer renderer-components @kind util */
import type { ShortcutClassParams } from '../Shortcut.type';

const shortcutClass = (params: ShortcutClassParams): string => {
  const { animate, state, pressedLook, fill, size, className } = params;
  const parts = [
    'shortcut',
    size === 'md' ? '' : `shortcut--${size}`,
    animate ? 'shortcut--animate' : '',
    state ? `shortcut--${state}` : '',
    state === 'pressed' && pressedLook === 'filled' ? 'shortcut--filled' : '',
    fill ? 'shortcut--fill' : '',
    className ?? '',
  ];
  return parts.filter(Boolean).join(' ');
};

export { shortcutClass };
