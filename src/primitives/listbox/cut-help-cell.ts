/* @layer renderer-components @kind util */
const cutHelpCell = (list: HTMLElement, index: number): HTMLElement | null => {
  const cell = list.querySelector<HTMLElement>(`[data-index="${index}"] > .listbox-cell + .listbox-cell`);
  if (!cell) return null;
  const cut = cell.scrollWidth > cell.clientWidth + 1 || cell.scrollHeight > cell.clientHeight + 1;
  return cut ? cell : null;
};

export { cutHelpCell };
