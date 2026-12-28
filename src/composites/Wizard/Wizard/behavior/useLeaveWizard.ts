/* @layer renderer-components @kind hook */
import { useCallback } from 'react';
import { useWizardExit } from '../../WizardExitGuard/behavior/useWizardExit';
import type { WizardExit } from '../../WizardExitGuard/behavior/useWizardExit.type';
import type { WizardApi, WizardValues } from '../../wizard.type';

const useLeaveWizard = <V extends WizardValues>(wizard: WizardApi<V>, onExit: () => void): WizardExit => {
  const { dirty, abandon } = wizard;
  const leave = useCallback(() => {
    abandon();
    onExit();
  }, [abandon, onExit]);
  return useWizardExit({ dirty, busy: false, onExit: leave });
};

export { useLeaveWizard };
