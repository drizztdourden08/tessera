/* @layer renderer-components @kind component */
import { Floating } from '../../../primitives/Floating';
import { Portal } from '../../../primitives/Portal';
import { cardOf } from '../behavior/card-of';
import type { KanbanCardData, KanbanFloatProps } from '../KanbanBoard.type';
import { KanbanCardBody } from './KanbanCardBody';

const KanbanFloat = <Item extends KanbanCardData>({ lift, shared, floatRef }: KanbanFloatProps<Item>) => {
  const card = cardOf(shared.columns, lift.cardId);
  if (!card) return null;
  const { point, grab } = lift;
  return (
    <Portal layer="tooltip">
      <Floating ref={floatRef} placement={{ left: point.x - grab.dx, top: point.y - grab.dy, width: grab.width }} className="kanban__float" aria-hidden="true">
        <KanbanCardBody card={card} shared={shared} className="kanban__float-card" />
      </Floating>
    </Portal>
  );
};

export { KanbanFloat };
