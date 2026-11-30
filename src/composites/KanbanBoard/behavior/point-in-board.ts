/* @layer renderer-components @kind util */
const pointInBoard = (board: HTMLElement | null, point: { clientX: number; clientY: number }): boolean => {
  if (!board) return false;
  const box = board.getBoundingClientRect();
  return point.clientX >= box.left && point.clientX <= box.right && point.clientY >= box.top && point.clientY <= box.bottom;
};

export { pointInBoard };
