/* @layer renderer-components @kind logic */
import { PEEK_LINGER_MS } from '../WindowTitleBar.constants';
import type { WindowTitleBarAwayMode, WindowTitleBarProps } from '../WindowTitleBar.type';
import type { PeekMode } from './peek-mode.type';

const peekMode = ({ fullscreen, peekStrip, peekLinger }: Pick<WindowTitleBarProps, 'fullscreen' | 'peekStrip' | 'peekLinger'>): PeekMode => {
  const mode: WindowTitleBarAwayMode = fullscreen ? 'fullscreen' : 'concealed';
  return { strip: peekStrip?.[mode] ?? true, lingerMs: peekLinger?.[mode] ?? PEEK_LINGER_MS[mode] };
};

export { peekMode };
