/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { Box } from '../../primitives/Box';
import { barShown } from './behavior/bar-shown';
import { peekMode } from './behavior/peek-mode';
import { titleBarClass } from './behavior/title-bar-class';
import { useOpenMenus } from './behavior/useOpenMenus';
import { usePeek } from './behavior/usePeek';
import { usePointerFocusBack } from './behavior/usePointerFocusBack';
import { useTitleBarLayout } from './behavior/useTitleBarLayout';
import { TitleBarPeekCue } from './sub-components/TitleBarPeekCue';
import { TitleBarPeekStrip } from './sub-components/TitleBarPeekStrip';
import { WindowControls } from './sub-components/WindowControls';
import { WindowTitleBarBrand } from './sub-components/WindowTitleBarBrand';
import { WindowTitleBarStart } from './sub-components/WindowTitleBarStart';
import { FULLSCREEN_ITEM, MAIN_MENU_ID } from './WindowTitleBar.constants';
import type { WindowTitleBarProps } from './WindowTitleBar.type';
import '../../theme/window-chrome.css';
import './WindowTitleBar.css';

const WindowTitleBar = (props: WindowTitleBarProps) => {
  const { title, logo, instance, menuLabel, onMenuOpenChange, maximized, fullscreen = false, pinned, onControl, concealed = false, peek, className = '' } = props;
  const barRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLElement>(null);
  const { groups, actions, controls, hidden, brand } = useTitleBarLayout(props, barRef, brandRef);
  const menus = useOpenMenus();
  const handleMenuOpenChange = (open: boolean): void => {
    menus.report(MAIN_MENU_ID, open);
    onMenuOpenChange?.(open);
  };
  const away = concealed || fullscreen;
  const { strip, lingerMs } = peekMode(props);
  const { peeking, hinting, focused, returnRef, handlers } = usePeek(away, barRef, peek === undefined, { menuOpen: menus.anyOpen, lingerMs });
  const focusBack = usePointerFocusBack(barRef, returnRef, menus.anyOpen);
  const shown = barShown(peek, peeking, focused, menus.anyOpen);

  const bar = (
    <Box ref={barRef} className={titleBarClass(away, shown, className)} data-app-region={away ? 'no-drag' : 'drag'} {...handlers} {...focusBack}>
      <WindowTitleBarStart
        menu={groups}
        menuLabel={menuLabel}
        onMenuOpenChange={handleMenuOpenChange}
        onActionMenuChange={menus.report}
        pin={controls.pin !== false}
        pinned={pinned}
        onControl={onControl}
        actions={actions}
        hidden={hidden}
      />
      <WindowTitleBarBrand ref={brandRef} title={title} logo={logo} instance={instance} fit={brand} />
      <WindowControls controls={controls} maximized={maximized} fullscreen={fullscreen} fullscreenAway={hidden.has(FULLSCREEN_ITEM)} onControl={onControl} />
    </Box>
  );

  return (
    <>
      {away && (
        <>
          {strip && <TitleBarPeekStrip shown={hinting && !shown} />}
          <TitleBarPeekCue shown={shown} handlers={handlers} />
        </>
      )}
      {bar}
    </>
  );
};

export { WindowTitleBar };
