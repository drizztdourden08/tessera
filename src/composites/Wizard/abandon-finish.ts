/* @layer renderer-components @kind util */
import type { Dispatch } from 'react';
import type { FinishSlot } from './finish-wizard.type';
import type { WizardAction, WizardValues } from './wizard.type';

const abandonFinish = <V extends WizardValues>(slot: FinishSlot, dispatch: Dispatch<WizardAction<V>>): void => {
  const running = slot.current;
  if (running === null) return;
  slot.current = null;
  running.abort();
  dispatch({ type: 'finish-abandon' });
};

export { abandonFinish };
