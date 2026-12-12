/* @layer renderer-components @kind logic */
import type { CommandKeyTarget } from '../CommandInput.type';

const caretInside = (direction: 'older' | 'newer', field: CommandKeyTarget): boolean => {
  const { value, selectionStart, selectionEnd } = field;
  if (direction === 'older') return value.slice(0, selectionStart ?? 0).includes('\n');
  return value.slice(selectionEnd ?? value.length).includes('\n');
};

export { caretInside };
