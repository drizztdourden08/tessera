/* @layer renderer-components @kind logic */
const outsideWindow = (view: { innerWidth: number; innerHeight: number }, point: { clientX: number; clientY: number }): boolean =>
  point.clientX < 0 || point.clientY < 0 || point.clientX >= view.innerWidth || point.clientY >= view.innerHeight;

export { outsideWindow };
