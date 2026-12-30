/* @layer renderer-components @kind util */
import type { HelpMode } from './listbox-help.type';

const applyHelp = (list: HTMLElement, mode: string | undefined): void => {
  if (mode === undefined) delete list.dataset.help;
  else list.dataset.help = mode;
};

const readWithHelp = (list: HTMLElement, mode: HelpMode | undefined, read: () => number): number => {
  const scroller = list.closest('.scroll-area');
  const top = scroller?.scrollTop ?? 0;
  const before = list.dataset.help;
  applyHelp(list, mode);
  const found = read();
  applyHelp(list, before);
  if (scroller && scroller.scrollTop !== top) scroller.scrollTo({ top, behavior: 'instant' });
  return found;
};

export { readWithHelp };
