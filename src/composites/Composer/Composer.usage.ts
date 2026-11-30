/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'A chat composer: one rounded box with a growing text input, a floating send button and an optional bar of tools.',
  useWhen: [
    'A person writes a message to a chat or an agent and sends it with Enter.',
    'The input should start on one line and grow with the text up to a limit.',
  ],
  avoidWhen: [
    { case: 'The text needs a formatting toolbar and a preview.', use: 'MarkdownEditor' },
    { case: 'The field is part of a form with a label and a hint.', use: 'Textarea' },
  ],
  rules: [
    'Pass value and onChange to control the text. onSubmit receives the text when the person sends it.',
    'Enter sends and Shift+Enter starts a new line. Enter while typing with an input method does not send.',
    'The input grows from one line to maxRows lines, 8 by default, then scrolls.',
    'The default send button is disabled while the text is blank or the composer is disabled. Pass sendSlot to put your own.',
    'busy shows a spinner on the default send button and stops Enter and the button from sending. The input stays editable.',
    'The send button floats at the bottom right inside the box, over the end of the input, which keeps room for it. The box starts as one row.',
    'bar sits on the left of a foot row under the input: attachments, a model picker, a hint. The row shows, and slides in, only when bar is set.',
    'leadingSlot renders before the input, inside the box: chips, attachments or a reply quote.',
    'Give the composer an aria-label when no visible label names it.',
  ],
  a11y: [
    'Focus inside the box shows the focus ring on the whole box.',
    'The send button carries a text label from the Tessera strings.',
  ],
  tree: {
    path: ['a value the user sets', 'free text or a number', 'a chat message, sent with Enter'],
    rule: 'Composer writes and sends one chat message in a rounded box.',
  },
  example: `import { useState } from 'react';
import { Composer } from '@drizztdourden08/tessera';

const ChatInput = () => {
  const [text, setText] = useState('');
  return (
    <Composer
      value={text}
      onChange={setText}
      onSubmit={() => setText('')}
      placeholder="Write a message"
      aria-label="Message"
    />
  );
};
`,
  propsHash: 'fc978f19bc30e6d6',
} satisfies ComponentUsage;

export { usage };
