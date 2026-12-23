/* @layer renderer-components @kind logic */
import { isHTMLElement } from '../../../primitives/dom/is-html-element';

const giveFocusBack = (bar: HTMLElement, back: Element): void => {
  const { body, activeElement: active } = bar.ownerDocument;
  if (active !== null && active !== body && !bar.contains(active)) return;
  if (back !== body && isHTMLElement(back) && back.isConnected) back.focus({ preventScroll: true });
  if (isHTMLElement(active) && bar.contains(bar.ownerDocument.activeElement)) active.blur();
};

export { giveFocusBack };
