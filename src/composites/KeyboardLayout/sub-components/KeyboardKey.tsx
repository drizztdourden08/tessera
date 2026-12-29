/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { Shortcut } from '../../../primitives/Shortcut';
import { cssVars } from '../behavior/css-vars';
import type { KeyboardKeyProps } from './KeyboardKey.type';

const KeyboardKey = (props: KeyboardKeyProps) => {
  const { placed, state, pressedLook } = props;
  const { id, key, x, y, w, h } = placed;
  return (
    <Box
      as="span"
      data-key-id={id}
      className="keyboard-key"
      style={cssVars({ '--key-x': x, '--key-y': y, '--key-w': w, '--key-h': h })}
    >
      <Shortcut keys={key} state={state} pressedLook={pressedLook} fill className="keyboard-key__cap" />
    </Box>
  );
};

export { KeyboardKey };
