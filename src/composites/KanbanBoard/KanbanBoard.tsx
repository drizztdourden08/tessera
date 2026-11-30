/* @layer renderer-components @kind component */
import { Box } from '../../primitives/Box';
import { useTesseraStrings } from '../../primitives/TesseraProvider/behavior/useTesseraStrings';
import '../../theme/visually-hidden.css';
import { boardClass } from './behavior/board-class';
import { useKanbanBoard } from './behavior/useKanbanBoard';
import type { KanbanBoardProps, KanbanCardData } from './KanbanBoard.type';
import { KanbanFloat } from './sub-components/KanbanFloat';
import { KanbanLanding } from './sub-components/KanbanLanding';
import { KanbanLane } from './sub-components/KanbanLane';
import './KanbanBoard.css';

const KanbanBoard = <Item extends KanbanCardData>(props: KanbanBoardProps<Item>) => {
  const { columns, label, stack = false } = props;
  const { kanbanBoard } = useTesseraStrings();
  const { boardRef, shared, collapsed, message, onPointerMove } = useKanbanBoard(props);
  const board = (
    <Box ref={boardRef} role="group" aria-label={label ?? kanbanBoard.board} className={boardClass(props)} onPointerMove={onPointerMove}>
      {columns.map((column, index) => (
        <KanbanLane key={column.id} column={column} index={index} collapsed={collapsed.includes(column.id)} shared={shared} />
      ))}
      {shared.lift && <KanbanFloat lift={shared.lift} shared={shared} />}
      {shared.landing && <KanbanLanding lift={shared.landing} board={boardRef} shared={shared} />}
      <Box className="visually-hidden" aria-live="polite">{message}</Box>
    </Box>
  );
  return stack ? <Box className="kanban-stack">{board}</Box> : board;
};

export { KanbanBoard };
