/* @layer renderer-components @kind component */
import { Textarea } from '../../../primitives/Textarea';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { COMMAND_MAX_ROWS } from '../CommandInput.constants';
import type { CommandTextAreaProps } from './CommandTextArea.type';

const CommandTextArea = ({ command, size, field, onKeyDown }: CommandTextAreaProps) => {
  const { common } = useTesseraStrings();
  return (
    <Textarea
      autoGrow
      rows={1}
      maxRows={COMMAND_MAX_ROWS}
      className="command-input__field"
      id={field.id}
      aria-label={field.label ?? common.command}
      aria-describedby={field.describedBy}
      placeholder={field.placeholder}
      invalid={field.invalid}
      disabled={field.disabled}
      size={size}
      value={command.value}
      onChange={(event) => command.change(event.target.value)}
      onKeyDown={onKeyDown}
    />
  );
};

export { CommandTextArea };
