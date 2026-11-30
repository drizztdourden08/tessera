/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { frameHead } from '../behavior/frame-head';
import { kanbanItemClass } from '../behavior/kanban-item-class';
import { kanbanItemData } from '../behavior/kanban-item-data';
import type { KanbanCardData, KanbanCardProps } from '../KanbanBoard.type';
import { KanbanCardFace } from './KanbanCardFace';
import { KanbanGroupFrame } from './KanbanGroupFrame';
import './KanbanCard.css';

const KanbanCard = <Item extends KanbanCardData>({ card, frame, slot, shared }: KanbanCardProps<Item>) => {
  const head = frameHead(frame);
  return (
    <Box
      as="li"
      className={kanbanItemClass(frame, shared)}
      data-swap-item=""
      data-reorder-index={slot}
      data-reorder-key={card.id}
      {...kanbanItemData({ card, frame, shared })}
      onPointerDownCapture={(event) => shared.onGrab(event, slot)}
    >
      {head && <KanbanGroupFrame group={head.group} column={head.column} listId={head.listId} shared={shared} />}
      <KanbanCardFace card={card} slot={slot} shared={shared} />
    </Box>
  );
};

export { KanbanCard };
