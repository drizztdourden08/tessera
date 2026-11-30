/* @layer renderer-components @kind util */
const segmentButtonClass = (active: boolean, mixed: boolean, icon: boolean): string =>
  ['segmented__btn', 'focus-ring-inset', active && 'segmented__btn--active', mixed && 'segmented__btn--mixed', icon && 'segmented__btn--icon'].filter(Boolean).join(' ');

export { segmentButtonClass };
