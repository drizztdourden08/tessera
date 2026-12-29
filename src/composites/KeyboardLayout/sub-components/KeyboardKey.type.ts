/* @layer renderer-components @kind types */
import type { ShortcutPressedLook, ShortcutState } from '../../../primitives/Shortcut';
import type { PlacedKey } from '../KeyboardLayout.type';

interface KeyboardKeyProps {
  placed: PlacedKey;
  state: ShortcutState;
  pressedLook?: ShortcutPressedLook;
}

export type { KeyboardKeyProps };
