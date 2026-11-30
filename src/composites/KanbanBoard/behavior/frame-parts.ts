/* @layer renderer-components @kind util */
import type { KanbanCardData } from '../KanbanBoard.type';
import { framePart } from './frame-part';
import { GHOST_ID } from './frame-parts.constants';
import type { FramePlace } from './frame-parts.type';
import { ghostGroup } from './ghost-group';
import { groupRuns } from './group-runs';

const frameParts = (cards: readonly KanbanCardData[], liftedId: string | undefined, ghost: number | undefined): Map<string, FramePlace> => {
  const resting = cards.filter((card) => card.id !== liftedId);
  const at = ghost === undefined ? undefined : cards.slice(0, ghost).filter((card) => card.id !== liftedId).length;
  const shown = at === undefined ? resting : [...resting.slice(0, at), { id: GHOST_ID, group: ghostGroup(resting[at - 1], resting[at]) }, ...resting.slice(at)];
  const places = new Map<string, FramePlace>();
  for (const { group, cards: run } of groupRuns(shown)) {
    if (group !== undefined) run.forEach(({ card }, place) => places.set(card.id, { group, part: framePart(place, run.length) }));
  }
  return places;
};

export { frameParts };
