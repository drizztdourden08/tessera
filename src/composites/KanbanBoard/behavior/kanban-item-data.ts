/* @layer renderer-components @kind logic */
import type { KanbanCardData, KanbanCardProps } from '../KanbanBoard.type';

const flag = (on: boolean): 'yes' | undefined => (on ? 'yes' : undefined);

const kanbanItemData = <Item extends KanbanCardData>({ card, frame, shared }: Pick<KanbanCardProps<Item>, 'card' | 'frame' | 'shared'>) => {
  const lifted = shared.lift?.cardId === card.id;
  return {
    'data-group': frame?.part,
    'data-folded': flag(frame !== undefined && shared.foldedGroups.includes(frame.group)),
    'data-lifted': flag(lifted),
    'data-landing': flag(shared.landing?.cardId === card.id),
    'data-flip': lifted ? undefined : card.id,
  };
};

export { kanbanItemData };
