/* @layer renderer-components @kind component */
import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { useTesseraStrings } from '../TesseraProvider/behavior/useTesseraStrings';
import { keyFace } from './behavior/key-face';
import { shortcutClass } from './behavior/shortcut-class';
import { Keycap } from './sub-components/Keycap';
import { MouseCap } from './sub-components/MouseCap';
import type { ShortcutKey, ShortcutProps } from './Shortcut.type';
import './Shortcut.css';

const Shortcut = (props: ShortcutProps) => {
  const {
    keys = [], mouse, legend = 'label', width, animate = false, state, pressedLook = 'edge', fill = false, size = 'md', className, ...rest
  } = props;
  const { keys: names } = useTesseraStrings();
  const list: readonly ShortcutKey[] = typeof keys === 'string' ? [keys] : keys;
  const caps: ReactNode[] = list.map((key) => <Keycap face={keyFace(key, legend, names, width)} />);
  if (mouse) caps.push(<MouseCap button={mouse} />);
  return (
    <kbd className={shortcutClass({ animate, state, pressedLook, fill, size, className })} {...rest}>
      {caps.map((cap, index) => (
        <Fragment key={index}>
          {index > 0 ? <span className="shortcut__joiner">+</span> : null}
          {cap}
        </Fragment>
      ))}
    </kbd>
  );
};

export { Shortcut };
