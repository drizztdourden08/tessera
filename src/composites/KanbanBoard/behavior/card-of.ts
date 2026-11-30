/* @layer renderer-components @kind util */
import type { KanbanCardData, KanbanColumn } from '../KanbanBoard.type';
import { cardPlace } from './card-place';

const cardOf = <Card extends KanbanCardData>(columns: readonly KanbanColumn<Card>[], cardId: string): Card | undefined => {
  const place = cardPlace(columns, cardId);
  return place && columns[place.column]?.cards[place.index];
};

export { cardOf };
