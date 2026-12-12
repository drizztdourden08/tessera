/* @layer renderer-components @kind types */
import type { KeyboardEventHandler } from 'react';
import type { CommandInputRowProps } from '../CommandInput.type';

type CommandTextAreaProps = Pick<CommandInputRowProps, 'command' | 'size' | 'field'> & { onKeyDown: KeyboardEventHandler<HTMLTextAreaElement> };

export type { CommandTextAreaProps };
