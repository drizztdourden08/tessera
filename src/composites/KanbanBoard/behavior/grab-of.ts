/* @layer renderer-components @kind util */
import type { PointerEvent } from 'react';
import type { CardGrab } from './card-lift.type';

const grabOf = (event: PointerEvent<HTMLElement>, slot: number): CardGrab => {
  const target = event.target instanceof Element ? event.target.closest('.kanban__card') : null;
  const box = (target ?? event.currentTarget).getBoundingClientRect();
  return { slot, dx: event.clientX - box.left, dy: event.clientY - box.top, width: box.width };
};

export { grabOf };
