/* @layer renderer-components @kind util */
import { cssZoomOf } from '../dom/css-zoom-of';
import { readWithHelp } from './read-with-help';

const widestOf = (drop: HTMLElement): number => {
  const { width } = drop.style;
  drop.style.width = 'max-content';
  const measured = drop.getBoundingClientRect().width / cssZoomOf(drop);
  drop.style.width = width;
  return measured;
};

const naturalWidth = (drop: HTMLElement): number => {
  const list = drop.querySelector<HTMLElement>('.listbox[data-help]');
  return list ? readWithHelp(list, undefined, () => widestOf(drop)) : widestOf(drop);
};

export { naturalWidth };
