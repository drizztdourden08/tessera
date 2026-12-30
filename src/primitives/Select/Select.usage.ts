/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'A field that opens a list and picks one option, or several, from plain options, from options in labelled groups, or from your own items.',
  useWhen: [
    'The user picks one value from a list too long to show as buttons, such as a country or a sprite size.',
    'The user picks several values from a fixed list and the list does not need typing to find them: pass values and onValuesChange.',
    'The options sit under labelled headings, such as warm and cool colours: pass groups.',
  ],
  avoidWhen: [
    { case: 'The user finds the option by typing, or may type a value that is not in the list.', use: 'Combobox' },
    { case: 'The list is short enough to show all at once.', use: 'SegmentedControl' },
    { case: 'The options are actions, not values for a field.', use: 'DropdownMenu' },
  ],
  rules: [
    'mixed shows the word Mixed in place of the chosen option, for a selection whose values differ. Choosing an option calls onChange, and the app clears mixed.',
    'Pass options for a plain list and groups for options under headings. Pass items for objects of your own, with the field that holds the value.',
    'When options and groups are both given, the options come first with no heading, then each group under its label. A group never hides the options.',
    'An option that sits in a group is not repeated in options; put it in one place only.',
    'Give an option a description to explain it, and leave columns out: the name stays whole, and the description sits beside it, or under it on two lines when the list is narrow. A description that is cut shows whole in a tooltip.',
    'The app owns the value: pass value and onChange for one choice, values and onValuesChange for several.',
    'Pass grow={false} to keep a fixed width (the token --field-w-inline, 256 px, shrinking to 160 px) beside other tools in a toolbar; TextInput, SearchInput and Combobox take the same prop.',
    'Pass width="fit" to size the control to its content, or width="narrow" for a 220 px control; TextInput, SearchInput and Combobox take the same prop.',
    'Pass width="narrow-fill" for the 220 px control that fills its row when the nearest container is under 420 px wide; it needs an ancestor with a container type, such as a drawer or a window header.',
    'Pass prefix to show a muted label inside the trigger before the value, so it reads Focus: Open.',
    'Use NativeSelect instead of Select for a form that posts to the browser, or on a touch screen.',
    'A list of more than 200 options draws only the rows in view, so a list of thousands opens and scrolls at once. Select, Combobox and the choice slots of DynamicInput share this list.',
    'In a list that long every row has the height of the first one; an item component of rows with other heights fits a list under 200 options.',
  ],
  a11y: [
    'The trigger is a combobox with a listbox; options are option rows, and a group heading names its block.',
    'The arrow keys, Home and End move through the options, Enter picks, Escape closes and returns focus to the trigger.',
    'In a long list the active option is always drawn, even far out of view, and each option gives its place and the size of its block.',
  ],
  tree: {
    path: ['a value the user sets', 'one choice', 'many, in a list'],
    rule: 'Select is the field that opens a list of options, plain or grouped, and picks one or several.',
  },
  example: `import { Select } from '@drizztdourden08/tessera';

interface TintPickerProps {
  tint: string;
  onTint: (tint: string) => void;
}

const TintPicker = ({ tint, onTint }: TintPickerProps) => (
  <Select
    value={tint}
    onChange={onTint}
    options={[{ value: 'none', label: 'No tint' }]}
    groups={[
      { label: 'Warm', options: [{ value: 'red', label: 'Red' }, { value: 'amber', label: 'Amber' }] },
      { label: 'Cool', options: [{ value: 'blue', label: 'Blue' }, { value: 'teal', label: 'Teal' }] },
    ]}
  />
);
`,
  propsHash: '04f7b16adb4d7fee',
} satisfies ComponentUsage;

export { usage };
