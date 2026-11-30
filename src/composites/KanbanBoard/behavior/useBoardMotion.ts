/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { FLIP_SELECTOR } from './motion.constants';
import type { FlipSnapshot } from './motion.type';
import { playFlip } from './play-flip';

const useBoardMotion = (boardRef: RefObject<HTMLElement | null>): void => {
  const before = useRef<FlipSnapshot>(new Map());
  const watcher = useRef<ResizeObserver | null>(null);
  const run = useCallback(() => {
    const board = boardRef.current;
    if (board) before.current = playFlip(board, before.current);
  }, [boardRef]);

  useLayoutEffect(() => {
    run();
    watcher.current ??= new ResizeObserver(run);
    boardRef.current?.querySelectorAll(FLIP_SELECTOR).forEach((node) => watcher.current?.observe(node));
  });

  useEffect(() => () => watcher.current?.disconnect(), []);
};

export { useBoardMotion };
