/* @layer renderer-components @kind logic */
const barShown = (peek: boolean | undefined, peeking: boolean, focused: boolean, menuOpen: boolean): boolean => (peek ?? peeking) || focused || menuOpen;

export { barShown };
