/* @layer renderer-components @kind constants */
import type { InputAdornment } from '../../primitives/field-control/input-adornment.type';
import type { ComboboxKeyState } from '../../primitives/Combobox/Combobox.type';
import type { CommandEntry, CommandKeyAction, CommandParamKind, CommandSpec, CommandSpecState, HistoryWalk, SuggestKeyAction } from './CommandInput.type';

const HISTORY_LIMIT = 50;

const IDLE_WALK: HistoryWalk = Object.freeze({ index: null, draft: '' });

const COMMAND_ARROWS: Readonly<Partial<Record<string, CommandKeyAction>>> = { ArrowUp: 'older', ArrowDown: 'newer' };

const SUGGEST_KEYS: Readonly<Partial<Record<string, SuggestKeyAction>>> = {
  Tab: 'complete', ArrowDown: 'list', ArrowUp: 'list', PageDown: 'list', PageUp: 'list',
};

const SUGGESTION_LIMIT = 6;

const NO_COMMANDS: readonly [] = [];

const NO_SPECS: readonly CommandSpec[] = Object.freeze([]);

const IDLE_SPEC: CommandSpecState = Object.freeze({ id: null, values: Object.freeze({}) });

const NO_OPTIONS: readonly string[] = Object.freeze([]);

const PARAM_WIDTH: Readonly<Record<CommandParamKind, 'sm' | 'md'>> = { text: 'md', choice: 'md', number: 'sm', boolean: 'sm' };

const COMMAND_MAX_ROWS = 8;

const CLOSED_LIST: ComboboxKeyState<CommandEntry> = Object.freeze({ open: false, active: undefined });

const COMMAND_PROMPT: InputAdornment = { icon: 'chevron-right' };

export { CLOSED_LIST, COMMAND_ARROWS, COMMAND_MAX_ROWS, COMMAND_PROMPT, HISTORY_LIMIT, IDLE_SPEC, IDLE_WALK, NO_COMMANDS, NO_OPTIONS, NO_SPECS, PARAM_WIDTH, SUGGEST_KEYS, SUGGESTION_LIMIT };
