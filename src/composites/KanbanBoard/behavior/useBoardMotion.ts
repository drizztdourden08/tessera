/* @layer renderer-components @kind hook */
import { useCallback, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { observeResize } from '../../../primitives/dom/observe-resize';
import { ownerWindowOf } from '../../../primitives/dom/owner-window';
import { FLIP_SELECTOR } from './motion.constants';
import type { FlipSnapshot } from './motion.type';
import { playFlip } from './play-flip';

const canMove = (board: HTMLElement): boolean => typeof (ownerWindowOf(board) as Window & typeof globalThis).ResizeObserver !== 'undefined';

const useBoardMotion = (boardRef: RefObject<HTMLElement | null>): void => {
  const before = useRef<FlipSnapshot>(new Map());
  const run = useCallback(() => {
    const board = boardRef.current;
    if (board) before.current = playFlip(board, before.current);
  }, [boardRef]);

  useLayoutEffect(() => {
    const board = boardRef.current;
    if (!board || !canMove(board)) return undefined;
    run();
    return observeResize(Array.from(board.querySelectorAll(FLIP_SELECTOR)), run);
  });
};

export { useBoardMotion };
