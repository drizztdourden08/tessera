/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { Text } from '../../../primitives/Text';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import type { TitleBarPeekCueProps } from './TitleBarPeekCue.type';
import './TitleBarPeekCue.css';

const TitleBarPeekCue = ({ shown, handlers }: TitleBarPeekCueProps) => {
  const { windows } = useTesseraStrings();
  return (
    <Box
      className={shown ? 'window-title-bar__cue window-title-bar__cue--hidden' : 'window-title-bar__cue'}
      data-app-region="no-drag"
      aria-hidden={shown}
      onMouseEnter={handlers.onMouseEnter}
      onMouseLeave={handlers.onMouseLeave}
    >
      <Text variant="caption">{windows.peekHint}</Text>
    </Box>
  );
};

export { TitleBarPeekCue };
