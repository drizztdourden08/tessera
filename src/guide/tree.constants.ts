/* @layer renderer-design-system @kind data */
import type { DecisionNode } from './tree.type';

const ACTIONS = {
  question: 'One action, or several related buttons?',
  answers: {
    'one action': {
      question: 'What does the action look like?',
      answers: {
        'a visible word': null, 'an icon only': null, 'irreversible, on a row': null,
        'irreversible, for a whole view': null, 'goes to a URL': null, 'copies a text': null, 'puts a changed setting back to its default': null,
        'tries a failed step again': null, 'a whole area the user presses': null, 'a main action with a menu of related ones': null,
      },
    },
    'several related buttons': {
      question: 'How do the buttons relate?',
      answers: {
        'only one can be on': null, 'each on or off by itself': null,
        'peer actions on one thing, read as one tool': null, 'separate decisions, with space between': null,
        'too many, or secondary': null,
        'actions on one item, folding into More when narrow': null, 'any nodes in one row, folding into a popover when narrow': null, 'tools in groups, each under a small label': null, 'tools in a row or column, with hints and options': null,
      },
    },
  },
} as const;

const VALUES = {
  question: 'What does the user set?',
  answers: {
    'free text or a number': {
      question: 'What shape is it?',
      answers: {
        'one line of text': null, 'several lines of text': null, 'a number typed in': null,
        'a number stepped up or down': null, 'text that follows a pattern': null, 'free words, as tags': null, 'structured data, as JSON': null, 'Markdown text, with a live preview': null,
        'a command, with its history': null, 'a chat message, sent with Enter': null, 'text shown as text, edited in place on click': null,
      },
    },
    'one choice': {
      question: 'How many options are there?',
      answers: { 'a few, all in view': null, 'many, in a list': null, 'many, found by typing': null },
    },
    'several choices': null, 'several choices from a long list': null, 'a number with named steps': null, 'pairs of a name and a value': null,
    'a short list of items with the same few fields': null,
    'on or off': {
      question: 'When does the change apply?',
      answers: { 'at once': null, 'when the form is sent': null },
    },
    'a colour': {
      question: 'Where does the picker sit?',
      answers: { 'in the page': null, 'behind a swatch button': null },
    },
    'an icon': null, 'a range': null, 'a colour from a palette': null, 'a colour from a ramp of steps': null, 'a file': null, 'files dropped or pasted onto an area': null,
    'a path to a file or folder': null,
    'a whole record': {
      question: 'What happens to the record?',
      answers: { 'edit it in place': null, 'create one in the page': null, 'create one in a dialog': null },
    },
    'several settings, behind one button': null, 'the label and help around an input': null, 'smaller form parts for a whole panel': null,
    'one option in a long form, with a reset': null, 'a long form split into tabs': null, 'one of nine anchor points': null,
    'the options of a game, in tabs and groups': null,
  },
} as const;

const STATUS = {
  question: 'What does it show?',
  answers: {
    'the state something is in': null, 'a count, or a dot for news': null, 'a value that sorts an item into a group': null,
    'a label and its value': null, 'terms and what they mean': null, 'a colour sample': null, 'a key or a shortcut': null,
    'a list of keys and what they do': null, 'a value to copy, such as an address or a key': null, 'a score in stars, or a rating to give': null,
    'a date or a time, such as 5 minutes ago': null, 'a row of attention chips that folds what does not fit': null, 'one cell per step, toned by its outcome': null,
  },
} as const;

const OVERLAYS = {
  question: 'What sits over the page?',
  answers: {
    'a hint on hover or focus': null, 'a question the user must answer': null, 'a dialog with its own layout': null,
    'a panel from the edge of the window': null, 'a search over every command': null, 'a cover over a part that is off': null, 'a bar or small dialog kept beside a rectangle': null,
    'a dim backdrop': null, 'a long job the user can hide or cancel': null, 'a guided tour of the screen, one part at a time': null,
    'a picture or a video opened large, with zoom': null, 'a menu at the pointer, opened by right-click or long press': null,
    'a grid of icons at the pointer, picked by hold and release': null,
  },
} as const;

const NAVIGATION = {
  question: 'Where does the user go?',
  answers: {
    'between views of one area': null, 'between pages, from the header': null, 'between pages, from a side list': null,
    'between sections of one long page': null, 'through a nested tree': null, 'to a search result': null, 'through the steps of one task': null,
    'between a few modes, from a floating switch': null, 'between the open documents of an editor': null,
    'up and down the levels of a path': null, 'around a large surface, from a small map of it': null,
  },
} as const;

const LAYOUT = {
  question: 'What are you arranging?',
  answers: {
    'a plain block': null, 'items in a row or a column': null, 'blocks stacked in a column': null, 'items on a grid': null, 'a main area with a side rail': null,
    'one item in the centre': null, 'one raised item': null, 'empty space': null, 'a line between sections': null,
    'content that scrolls': null, 'a full-height page that scrolls inside one frame': null, 'more content behind a line that shows or hides it': null, 'a list beside its detail': null, 'two panes the user resizes': null,
    'a side panel the user drags wider': null, 'a side panel with a heading that folds to a rail': null, 'the button that folds a panel to its edge': null,
    'one slide at a time from a set': null,
    'content that changes with a key': null,
    'a list beside an editor, with unsaved edits guarded': null, 'a list, an editor and an inspector side by side': null, 'a frame with a toolbar on its top edge': null,
    'an app frame with its navigation': null, 'panels the user docks and moves': null, 'toolbars the user docks on the edges of a work area': null,
    'a header with an icon and a title over a block': null, 'a picture, a colour or a scene behind a block': null,
    'a settings screen': {
      question: 'Which part of it?',
      answers: { 'the whole page': null, 'one section of rows': null, 'a list of groups': null },
    },
    'window chrome': { question: 'Which part of the window?', answers: { 'the title bar': null, 'a header inside the window': null, 'the status line at the foot': null } },
    'website chrome': { question: 'Which part of the site?', answers: { 'the band at the top': null, 'the line at the foot': null, 'the root of the page': null } },
    'a ready-made app panel': { question: 'Which panel?', answers: { 'facts in groups': null, 'an opening banner with art': null } },
    'the app root': null,
  },
} as const;

const FEEDBACK = {
  question: 'What are you telling the user?',
  answers: {
    'work is running, length unknown': null, 'progress toward an end, as a bar': null, 'progress toward an end, in a small round space': null, 'a short message that passes': null,
    'a note that stays on the page': null, 'a note in a bubble with a tail': null, 'nothing is here yet': null, 'a hint for what is under the pointer': null,
    'a part of the page failed': null, 'something failed to load, with Retry': null, 'a long job with steps, a log or a failure': null, 'the app is starting, or starting again': null,
    'the results of a list of checks': null, 'a question that blocks one region until it is answered': null,
    'what blocks a save, with a jump to each field': null, 'whether the edits are saved, with Save and Discard': null, 'a value that shows when it changes and fades': null,
  },
} as const;

const SCREENS = {
  question: 'What is the screen for?',
  answers: {
    'working across pages, picked from a side list': null, 'an informational window with no tools, such as About or credits': null,
    'one short task with a status, such as an update check': null, 'one big custom surface, such as calibration': null,
  },
} as const;

const TEXT = {
  question: 'What kind of text?',
  answers: {
    'a heading': null, 'a section heading with an action': null, 'running text': null, 'a quotation': null,
    'a block of code': null, 'words that draw the eye, animated': null, 'formatted text from Markdown, such as release notes': null, 'a bulleted or numbered list of short items': null, 'long text clamped to a few lines': null, 'one line that slides when it is too long': null,
  },
} as const;

const DATA = {
  question: 'What data are you showing?',
  answers: {
    'rows and columns to sort and filter': null, 'a small table of facts that is only read': null, 'a flat table of rows that drops columns as it narrows': null, 'filters over a collection': null, 'a menu to group a collection by one field': null, 'group by chips with an Add group menu, like a filter bar': null, 'a menu to sort a collection by one field and a direction': null,
    'a list the user adds to, renames and deletes from': null, 'a list the user reorders, with on and off icons on each row': null,
    'one record, compact and read only': null, 'a row in a list, with its actions': null, 'a card for each item of a list, folded to one line': null,
    'the title line of an item, with icon, code, badges and actions': null, 'a stream of log lines': null, 'a conversation of messages and tool calls': null,
    'items of a catalogue, as cards': null, 'one item as a tile with a picture, a name and corner marks': null, 'the seats of a lobby, taken, open or to add': null, 'cards in columns the user drags between, such as tasks by state': null,
    'files, with their size, date, open and reveal': null,
    'trees side by side on one row axis': null,
    'a web page in a frame': { question: 'At what size?', answers: { 'at the size of its box': null, 'at its own page size, scaled to fit': null } },
    'a headline number that does one thing': null, 'a long list drawn only where it is in view': null, 'a long grid of equal tiles drawn only where it is in view': null, 'a block of bytes as hex pairs, picked and typed over': null, 'the bits of a byte or a word as named cells': null, 'a rectangle dragged over items to pick them': null,
    'a drawing': { question: 'How is it drawn?', answers: { 'in pixels': null, 'in shapes': null } },
    'a chart': {
      question: 'What should the chart show?',
      answers: {
        'a trend over recent samples': null, 'one value against its limit': null, 'a headline number with its trend': null, 'a whole split into parts': null,
        'progress in equal segments': null,
      },
    },
    'a picture or a video': {
      question: 'Which one?',
      answers: { 'a picture that holds its box': null, 'a small framed picture': null, 'a video': null },
    },
    'controller or keyboard input': {
      question: 'What about the input?',
      answers: {
        'a keyboard with keys marked': null, 'a tour of shortcuts': null, 'which buttons are held': null,
        'where a stick points': null, 'every input on a controller': null, 'a blank controller to draw on': null,
      },
    },
  },
} as const;

const ICONS_AND_BRAND = {
  question: 'Which mark?',
  answers: {
    'an icon from the set': null, 'a small stroke glyph': null, 'an icon from your own path': null, 'an emoji': null,
    'the search mark': null, 'an app logo': null, 'an app mark alone': null, 'an app name': null, 'an app mascot': null,
    'the brand scene': null, 'the interactive mosaic': null,
  },
} as const;

const DECISION_TREE = {
  question: 'What are you placing?',
  answers: {
    'actions': ACTIONS,
    'a value the user sets': VALUES,
    'a status, a count or a label': STATUS,
    'something over the page': OVERLAYS,
    'a full screen view': SCREENS,
    'navigation': NAVIGATION,
    'layout': LAYOUT,
    'feedback': FEEDBACK,
    'text': TEXT,
    'data': DATA,
    'icons and brand': ICONS_AND_BRAND,
  },
} as const satisfies DecisionNode;

export { DECISION_TREE };
