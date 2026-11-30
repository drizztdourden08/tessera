/* @layer renderer-components @kind util */
import { CARD_FACE } from './insertion-slot.constants';

const faceBox = (item: HTMLElement): DOMRect => {
  const face = item.querySelector<HTMLElement>(CARD_FACE)?.getBoundingClientRect();
  return face && face.height > 0 ? face : item.getBoundingClientRect();
};

export { faceBox };
