/* @layer renderer-components @kind constants */
const NAMED_KEY_CODES: Readonly<Record<string, string>> = {
  esc: 'Escape', printscreen: 'PrintScreen', scrolllock: 'ScrollLock', pause: 'Pause',
  '`': 'Backquote', '-': 'Minus', '=': 'Equal', backspace: 'Backspace', tab: 'Tab', '[': 'BracketLeft', ']': 'BracketRight',
  '\\': 'Backslash', capslock: 'CapsLock', ';': 'Semicolon', '\'': 'Quote', enter: 'Enter', ',': 'Comma', '.': 'Period', '/': 'Slash',
  'shift-left': 'ShiftLeft', 'shift-right': 'ShiftRight', 'ctrl-left': 'ControlLeft', 'ctrl-right': 'ControlRight',
  'win-left': 'MetaLeft', 'win-right': 'MetaRight', 'alt-left': 'AltLeft', 'alt-right': 'AltRight', space: 'Space', menu: 'ContextMenu',
  insert: 'Insert', home: 'Home', pageup: 'PageUp', delete: 'Delete', end: 'End', pagedown: 'PageDown',
  up: 'ArrowUp', left: 'ArrowLeft', down: 'ArrowDown', right: 'ArrowRight',
  numlock: 'NumLock', 'numpad-divide': 'NumpadDivide', 'numpad-times': 'NumpadMultiply', 'numpad-minus': 'NumpadSubtract',
  'numpad-plus': 'NumpadAdd', 'numpad-enter': 'NumpadEnter', 'numpad-dot': 'NumpadDecimal',
};

const KEY_CODE_RULES: readonly (readonly [pattern: RegExp, code: string])[] = [
  [/^([A-Z])$/, 'Key$1'],
  [/^(\d)$/, 'Digit$1'],
  [/^numpad-(\d)$/, 'Numpad$1'],
];

export { KEY_CODE_RULES, NAMED_KEY_CODES };
