/* @layer renderer-components @kind component */
import { Anchored } from '../Anchored';
import { Portal } from '../Portal';
import { useCutHelp } from './useCutHelp';
import type { ListboxHelpTipProps } from './listbox-help.type';

const ListboxHelpTip = (props: ListboxHelpTipProps) => {
  const cut = useCutHelp(props);
  if (!cut) return null;
  return (
    <Portal key={cut.index} layer="tooltip">
      <Anchored anchorRef={cut.anchorRef} placement="bottom-start" layer="tooltip" portal={false} role="tooltip" className="tooltip">
        {cut.text}
      </Anchored>
    </Portal>
  );
};

export { ListboxHelpTip };
