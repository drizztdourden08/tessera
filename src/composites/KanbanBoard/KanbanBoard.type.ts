/* @layer renderer-components @kind types */
import type { KeyboardEvent, MouseEvent, PointerEvent, ReactNode, Ref, RefObject } from 'react';
import type { CardTone } from '../../primitives/Card';
import type { TagCategoryColor } from '../../primitives/Tag';
import type { ReorderDrag } from '../reorder/reorder.type';
import type { CardLift } from './behavior/card-lift.type';

type KanbanColumnWidth = 'fixed' | 'fill';

type KanbanColumnHeight = 'stretch' | 'fit';

interface KanbanCardData {
  id: string;
  group?: string;
}

interface KanbanColumn<Card extends KanbanCardData = KanbanCardData> {
  id: string;
  title: string;
  header?: ReactNode;
  cards: readonly Card[];
  badge?: ReactNode;
  action?: ReactNode;
  top?: ReactNode;
  accent?: TagCategoryColor;
  dropOnly?: boolean;
}

interface KanbanDragState {
  cardId: string;
  from: string;
}

interface CardDragPending {
  x: number;
  y: number;
  pointerId: number;
}

type CardDragHandlers = Partial<ReturnType<ReorderDrag['handlers']>>;

interface KanbanPlace {
  columnId: string;
  index: number;
}

interface KanbanMove {
  cardId: string;
  from: KanbanPlace;
  to: KanbanPlace;
  above?: string;
  below?: string;
}

interface KanbanGroupFold {
  open: boolean;
  toggle: () => void;
  controls: string;
}

type KanbanCardFrameMode = 'card' | 'none';

interface KanbanCardFrame {
  edgeTone: CardTone | undefined;
  tint: TagCategoryColor | undefined;
}

interface KanbanBoardProps<Card extends KanbanCardData = KanbanCardData> {
  columns: readonly KanbanColumn<Card>[];
  renderCard: (card: Card, frame: KanbanCardFrame) => ReactNode;
  onMove: (move: KanbanMove) => void;
  onCardOpen?: (cardId: string) => void;
  renderGroupHeader?: (group: string, column: KanbanColumn<Card>, fold: KanbanGroupFold) => ReactNode;
  cardLabel?: (card: Card) => string;
  cardEdgeTone?: (card: Card) => CardTone | undefined;
  cardTint?: (card: Card) => TagCategoryColor | undefined;
  groupAccent?: (groupId: string) => TagCategoryColor | undefined;
  cardFrame?: KanbanCardFrameMode;
  columnWidth?: KanbanColumnWidth;
  columnHeight?: KanbanColumnHeight;
  grip?: boolean;
  cardDrag?: boolean;
  onDragStateChange?: (drag: KanbanDragState | null) => void;
  foldable?: boolean;
  stack?: boolean;
  label?: string;
  collapsed?: readonly string[];
  defaultCollapsed?: readonly string[];
  onCollapsedChange?: (columnId: string, collapsed: boolean) => void;
  foldedGroups?: ReadonlySet<string> | readonly string[];
  onFoldedGroupsChange?: (foldedGroups: readonly string[]) => void;
  className?: string;
}

interface KanbanShared<Card extends KanbanCardData> {
  columns: readonly KanbanColumn<Card>[];
  renderCard: (card: Card, frame: KanbanCardFrame) => ReactNode;
  renderGroupHeader: ((group: string, column: KanbanColumn<Card>, fold: KanbanGroupFold) => ReactNode) | undefined;
  cardLabel: (card: Card) => string;
  cardEdgeTone: ((card: Card) => CardTone | undefined) | undefined;
  cardTint: ((card: Card) => TagCategoryColor | undefined) | undefined;
  groupAccent: ((groupId: string) => TagCategoryColor | undefined) | undefined;
  cardFrame: KanbanCardFrameMode;
  grip: boolean;
  cardDrag: (slot: number) => CardDragHandlers;
  foldable: boolean;
  drag: ReorderDrag;
  onCardKeyDown: (event: KeyboardEvent<HTMLElement>, card: Card) => void;
  onCardClick: (event: MouseEvent<HTMLElement>, card: Card) => void;
  onToggle: (columnId: string) => void;
  foldedGroups: readonly string[];
  onGroupToggle: (group: string) => void;
  lift: CardLift | null;
  landing: CardLift | null;
  onLanded: () => void;
  onGrab: (event: PointerEvent<HTMLElement>, slot: number) => void;
}

interface KanbanColumnProps<Card extends KanbanCardData> {
  column: KanbanColumn<Card>;
  index: number;
  collapsed: boolean;
  shared: KanbanShared<Card>;
}

interface KanbanLaneHeadProps<Card extends KanbanCardData> {
  column: KanbanColumn<Card>;
  toggle: ReactNode;
}

interface KanbanRun<Card extends KanbanCardData> {
  group: string | undefined;
  cards: { card: Card; at: number }[];
}

type KanbanFramePart = 'first' | 'middle' | 'last' | 'only';

interface KanbanGroupFrameProps<Card extends KanbanCardData> {
  group: string;
  column: KanbanColumn<Card>;
  listId: string;
  shared: KanbanShared<Card>;
}

interface KanbanCardProps<Card extends KanbanCardData> {
  card: Card;
  frame?: { group: string; part: KanbanFramePart; column: KanbanColumn<Card>; listId: string } | undefined;
  slot: number;
  shared: KanbanShared<Card>;
}

interface KanbanCardFaceProps<Card extends KanbanCardData> {
  card: Card;
  slot: number;
  shared: KanbanShared<Card>;
}

interface KanbanCardBodyProps<Card extends KanbanCardData> {
  card: Card;
  shared: KanbanShared<Card>;
  className: string;
}

interface KanbanGhostProps<Card extends KanbanCardData> {
  card: Card;
  frame?: { group: string; part: KanbanFramePart; column: KanbanColumn<Card>; listId: string } | undefined;
  shared: KanbanShared<Card>;
}

interface KanbanFloatProps<Card extends KanbanCardData> {
  lift: CardLift;
  shared: KanbanShared<Card>;
  floatRef?: Ref<HTMLDivElement>;
}

interface KanbanLandingProps<Card extends KanbanCardData> {
  lift: CardLift;
  board: RefObject<HTMLElement | null>;
  shared: KanbanShared<Card>;
}

interface KanbanToggleProps {
  columnId: string;
  title: string;
  collapsed: boolean;
  controls: string | undefined;
  onToggle: (columnId: string) => void;
}

interface CardPlace {
  column: number;
  index: number;
}

export type {
  CardDragHandlers, CardDragPending, CardPlace, KanbanBoardProps, KanbanCardBodyProps, KanbanCardData, KanbanCardFaceProps, KanbanFloatProps, KanbanGhostProps, KanbanCardFrame, KanbanCardFrameMode, KanbanCardProps, KanbanColumn, KanbanColumnHeight, KanbanColumnProps, KanbanColumnWidth, KanbanDragState, KanbanFramePart, KanbanGroupFold, KanbanGroupFrameProps, KanbanLaneHeadProps, KanbanLandingProps, KanbanMove, KanbanPlace, KanbanRun, KanbanShared,
  KanbanToggleProps,
};
