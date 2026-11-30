/* @layer renderer-components @kind component */
import { useCallback, useEffect } from 'react';
import { Floating } from '../../../primitives/Floating';
import { Portal } from '../../../primitives/Portal';
import { cardOf } from '../behavior/card-of';
import { landFloat } from '../behavior/land-float';
import type { KanbanCardData, KanbanLandingProps } from '../KanbanBoard.type';
import { KanbanCardBody } from './KanbanCardBody';

const KanbanLanding = <Item extends KanbanCardData>({ lift, board, shared }: KanbanLandingProps<Item>) => {
  const card = cardOf(shared.columns, lift.cardId);
  const { onLanded } = shared;
  const attach = useCallback((node: HTMLDivElement | null) => (node ? landFloat(node, board.current, onLanded) : undefined), [board, onLanded]);
  useEffect(() => {
    if (!card) onLanded();
  }, [card, onLanded]);
  if (!card) return null;
  const { point, grab } = lift;
  return (
    <Portal layer="tooltip">
      <Floating ref={attach} placement={{ left: point.x - grab.dx, top: point.y - grab.dy, width: grab.width }} className="kanban__float" aria-hidden="true">
        <KanbanCardBody card={card} shared={shared} className="kanban__float-card" />
      </Floating>
    </Portal>
  );
};

export { KanbanLanding };
