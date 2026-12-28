/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import type { TitleBarPeekStripProps } from './TitleBarPeekStrip.type';
import './TitleBarPeekStrip.css';

const TitleBarPeekStrip = ({ shown }: TitleBarPeekStripProps) => (
  <Box
    className={shown ? 'window-title-bar__strip window-title-bar__strip--shown' : 'window-title-bar__strip'}
    data-app-region="no-drag"
    aria-hidden
  />
);

export { TitleBarPeekStrip };
