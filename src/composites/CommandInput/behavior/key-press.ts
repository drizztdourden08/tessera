/* @layer renderer-components @kind logic */
import type { KeyboardEvent } from 'react';
import type { CommandKeyEvent, CommandKeyTarget } from '../CommandInput.type';

const keyPress = (event: KeyboardEvent<CommandKeyTarget>): CommandKeyEvent => {
  const { key, altKey, ctrlKey, metaKey, shiftKey } = event;
  return { key, altKey, ctrlKey, metaKey, shiftKey, isComposing: event.nativeEvent.isComposing };
};

export { keyPress };
