/* @layer renderer-components @kind component */
import { useCallback, useEffect } from 'react';
import { cardOf } from '../behavior/card-of';
import { landFloat } from '../behavior/land-float';
import type { KanbanCardData, KanbanLandingProps } from '../KanbanBoard.type';
import { KanbanFloat } from './KanbanFloat';

const KanbanLanding = <Item extends KanbanCardData>({ lift, board, shared }: KanbanLandingProps<Item>) => {
  const card = cardOf(shared.columns, lift.cardId);
  const { onLanded } = shared;
  const attach = useCallback((node: HTMLDivElement | null) => (node ? landFloat(node, board.current, onLanded) : undefined), [board, onLanded]);
  useEffect(() => {
    if (!card) onLanded();
  }, [card, onLanded]);
  if (!card) return null;
  return <KanbanFloat lift={lift} shared={shared} floatRef={attach} />;
};

export { KanbanLanding };
