/* @layer renderer-components @kind component */
import type { KeyboardEvent } from 'react';
import type { ComboboxKeyState } from '../../../primitives/Combobox/Combobox.type';
import { Box } from '../../../primitives/Box';
import { Button } from '../../../primitives/Button';
import { Combobox } from '../../../primitives/Combobox';
import { Icon } from '../../../primitives/Icon';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { COMMAND_COLUMNS } from '../behavior/command-columns.constants';
import { CLOSED_LIST, COMMAND_PROMPT } from '../CommandInput.constants';
import type { CommandEntry, CommandInputRowProps, CommandKeyTarget } from '../CommandInput.type';
import { CommandTextArea } from './CommandTextArea';

const CommandInputRow = (props: CommandInputRowProps) => {
  const { command, size, sendLabel, field, picker } = props;
  const { common } = useTesseraStrings();
  const disabled = field.disabled === true;
  const onKeyDown = (event: KeyboardEvent<CommandKeyTarget>, list: ComboboxKeyState<CommandEntry>) => {
    field.onKeyDown?.(event);
    if (!event.defaultPrevented) command.onKeyDown(event, list);
  };
  const line = field.multiline === true ? (
    <CommandTextArea command={command} size={size} field={field} onKeyDown={(event) => onKeyDown(event, CLOSED_LIST)} />
  ) : (
    <Combobox<CommandEntry, 'command'>
      freeText
      className="command-input__field"
      id={field.id}
      aria-label={field.label ?? common.command}
      aria-describedby={field.describedBy}
      listLabel={common.commands}
      placeholder={field.placeholder}
      invalid={field.invalid}
      disabled={disabled}
      size={size}
      start={COMMAND_PROMPT}
      items={command.hits}
      getKey="command"
      getLabel="command"
      valueField="command"
      value={null}
      onChange={command.complete}
      columns={COMMAND_COLUMNS}
      filter={false}
      highlight={false}
      query={command.value}
      onQueryChange={command.change}
      onKeyDown={onKeyDown}
    />
  );
  return (
    <Box className="command-input__row">
      {picker}
      {line}
      <Button variant="primary" size={size} icon={<Icon name="send" />} disabled={disabled || !command.ready} onClick={command.send}>
        {sendLabel ?? common.send}
      </Button>
    </Box>
  );
};

export { CommandInputRow };
