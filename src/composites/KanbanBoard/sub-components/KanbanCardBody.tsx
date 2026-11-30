/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { Card } from '../../../primitives/Card';
import { Icon } from '../../../primitives/Icon';
import { tagHueClass } from '../../../primitives/tag-hue/tag-hue-class';
import { GRIP_ICON_SIZE } from '../KanbanBoard.constants';
import type { KanbanCardBodyProps, KanbanCardData } from '../KanbanBoard.type';

const KanbanCardBody = <Item extends KanbanCardData>({ card, shared, className }: KanbanCardBodyProps<Item>) => {
  const edgeTone = shared.cardEdgeTone?.(card);
  const tint = shared.cardTint?.(card);
  const tinted = tint === undefined ? '' : ` ${tagHueClass(tint)}`;
  const row = (
    <Box className="kanban__card-row">
      {shared.grip && <Box className="kanban__grip-mark"><Icon name="grip-vertical" size={GRIP_ICON_SIZE} /></Box>}
      <Box className="kanban__card-body">{shared.renderCard(card, { edgeTone, tint })}</Box>
    </Box>
  );
  if (shared.cardFrame === 'none') return <Box className={`kanban__card kanban__card--bare${tinted} ${className}`}>{row}</Box>;
  return <Card className={`kanban__card${tinted} ${className}`} edgeTone={edgeTone}>{row}</Card>;
};

export { KanbanCardBody };
