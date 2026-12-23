/* @layer renderer-components @kind types */
import type { Peek } from '../behavior/usePeek.type';

interface TitleBarPeekCueProps {
  shown: boolean;
  handlers: Pick<Peek['handlers'], 'onMouseEnter' | 'onMouseLeave'>;
}

export type { TitleBarPeekCueProps };
