/* @layer renderer-components @kind util */
import { KEY_CODE_RULES, NAMED_KEY_CODES } from './key-code.constants';
import type { KeyboardTarget } from '../KeyboardLayout.type';

const keyCode = (id: KeyboardTarget): string => {
  const rule = KEY_CODE_RULES.find(([pattern]) => pattern.test(id));
  return rule ? id.replace(rule[0], rule[1]) : NAMED_KEY_CODES[id] ?? id;
};

export { keyCode };
