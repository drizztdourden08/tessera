/* @layer renderer-components @kind data */
import type { ComponentUsage } from '../../guide/usage.type';

const usage = {
  job: 'The title bar of a frameless desktop window: the brand in the middle, the main menu at the start and the window buttons at the end.',
  useWhen: [
    'A desktop app draws its own window frame and needs a title bar that drags the window and holds its buttons.',
    'A few app wide actions earn a place beside the brand, such as Search, Report a bug, or a menu of window groups.',
  ],
  avoidWhen: [
    { case: 'The header belongs to one view inside the window, with its own title and actions.', use: 'ContentHeader' },
    { case: 'The window is a page or a dialog of the app, not the frame of the app itself.', use: 'ScreenWindow' },
  ],
  rules: [
    'The app owns the window state: pass maximized, fullscreen and pinned, and act on each control in onControl.',
    'Hide a control the host lacks in controls, such as close: false; controls={false} hides them all, for a host with no window buttons.',
    'Every action but a volume has a label and an icon; tone and effect mark the icon, the same on a command, a status or a dropdown action.',
    'Set disabled on an action that cannot run now, such as Undo with nothing to undo; disabledReason says why in its tooltip.',
    'Use bar volume for a sound level: the bar draws VolumeControl, and the main menu lists a Mute or Unmute row and a slider row named by label.',
    'Use bar dropdown for an action with a few choices of its own; narrow windows fold it into the main menu as a sub-menu.',
    'Keep the actions few: narrow windows move them into the main menu, then shrink the brand.',
    'While concealed or full screen, a pointer move drops a gold strip over the top of the content, which fades when the pointer rests.',
    'peekStrip turns that strip off per mode, such as peekStrip={{ fullscreen: false }}; both are on by default.',
    'Where the strip is off, a labelled handle at the top edge says how to show the bar instead; it fades while the bar peeks.',
    'The strip takes no layout space: it is fixed to the top of the window, above the page.',
    'Recolour the strip with --title-bar-strip-fill, -shine, -edge, -glow and -ripple.',
    'Size it with --title-bar-strip-h, -glow-size and -ripple-h; --title-bar-strip-ripple-opacity sets how strong the ripple starts.',
    'A peeked bar stays after the pointer leaves it, 1000 ms while concealed and 400 ms in full screen; peekLinger sets either in milliseconds.',
    'A window both concealed and full screen takes the full screen values of peekStrip and peekLinger.',
    'With reduced motion the strip shows without bounce or ripple.',
    'A pointer pick, click or click away gives focus back to what held it before the bar, or leaves it on the body; keyboard use keeps focus on the bar.',
    'The main menu hamburger turns into an X while its menu is open; no other menu button in Tessera does.',
    'view moves the View sub-menu to a group and position of menu; view={false} hides it, and the main menu then lists pin and full screen while the bar tucks them away.',
    'viewItems adds your own entries to the View sub-menu, after the pin and full screen rows and a separator; they are DropdownMenu nodes, so check items and sub-menus work.',
    'With view={false} and viewItems set, the main menu still draws a View sub-menu holding only the viewItems, at the start of the bar group; without viewItems it draws none.',
    'tucked renames, moves or hides the pin and full screen rows the main menu lists with view={false}; group and position work as in view.',
    'A tucked label names its row in both states and activeLabel the pinned or full screen one; the bar buttons and View keep their names.',
    'A row hidden with tucked is gone from the menu, so a narrow window that tucks its button leaves that button out of reach.',
    'onFitChange hears which bar items a narrow window tucks away, as control:pin, control:fullscreen or action: and the action id; never read the markup for it.',
    'Pin and full screen are menu actions whose label and icon say what a pick does; a check mark in a title bar menu means on.',
  ],
  a11y: [
    'Each action is an icon button named by its label, with a tooltip and aria-keyshortcuts for its shortcut.',
    'A disabled action keeps focus with aria-disabled and describes its reason, so the keyboard reaches the tooltip; its main menu row is disabled.',
    'A dropdown action is a menu button with aria-haspopup; its menu takes the keys of DropdownMenu.',
    'A concealed bar opens on focus and on Alt, so the keyboard always reaches it.',
  ],
  tree: {
    path: ['layout', 'window chrome', 'the title bar'],
    rule: 'WindowTitleBar is the one title bar of a frameless window, with the same brand, menu and controls in every app.',
  },
  example: `import { WindowTitleBar } from '@drizztdourden08/tessera';
import type { MenuGroup, WindowControl, WindowTitleBarAction } from '@drizztdourden08/tessera';

interface AppTitleBarProps {
  menu: MenuGroup[];
  grouped: boolean;
  maximized: boolean;
  onGroup: (grouped: boolean) => void;
  onSearch: () => void;
  onControl: (control: WindowControl) => void;
}

const AppTitleBar = ({ menu, grouped, maximized, onGroup, onSearch, onControl }: AppTitleBarProps) => {
  const actions: WindowTitleBarAction[] = [
    { id: 'search', icon: 'search', label: 'Search', shortcut: 'Ctrl+K', tone: 'primary', onSelect: onSearch },
    {
      id: 'group',
      icon: 'group',
      label: 'Window group',
      bar: 'dropdown',
      tone: grouped ? 'info' : undefined,
      effect: grouped ? 'ping' : undefined,
      groups: [{
        id: 'group',
        items: [
          { id: 'alone', kind: 'radio', label: 'No group', checked: !grouped, onSelect: () => onGroup(false) },
          { id: 'grouped', kind: 'radio', label: 'Group with the main window', checked: grouped, onSelect: () => onGroup(true) },
        ],
      }],
    },
  ];
  return <WindowTitleBar title="Brock" menu={menu} actions={actions} maximized={maximized} onControl={onControl} />;
};
`,
  propsHash: 'c56bb635be3e26c1',
} satisfies ComponentUsage;

export { usage };
