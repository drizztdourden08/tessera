/* @layer renderer-components @kind hook */
import { useCallback, useMemo, useReducer, useRef } from 'react';
import { useTesseraStrings } from '../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { abandonFinish } from './abandon-finish';
import { finishWizard } from './finish-wizard';
import { firstStepId } from './first-step-id';
import { initialWizardState } from './initial-wizard-state';
import { isDirty } from './is-dirty';
import { wizardMoves } from './wizard-moves';
import { wizardReducer } from './wizard-reducer';
import { wizardView } from './wizard-view';
import type { FinishSlot } from './finish-wizard.type';
import type { WizardApi, WizardOptions, WizardValues } from './wizard.type';

const useWizard = <V extends WizardValues>(options: WizardOptions<V>): WizardApi<V> => {
  const { steps, initialValues, onFinish, onFinished } = options;
  const { wizard } = useTesseraStrings();
  const [state, dispatch] = useReducer(
    wizardReducer<V>,
    initialValues,
    (values) => initialWizardState(values, firstStepId(steps, values)),
  );
  const handlers = useRef({ onFinish, onFinished });
  handlers.current = { onFinish, onFinished };
  const slot = useRef<FinishSlot>({ current: null });

  const view = useMemo(() => wizardView(steps, state), [steps, state]);
  const moves = useMemo(() => wizardMoves(view, dispatch), [view]);

  const abandon = useCallback(() => abandonFinish(slot.current, dispatch), []);
  const goBack = useCallback(() => {
    abandon();
    moves.goBack();
  }, [abandon, moves]);

  const finish = useCallback(
    () => finishWizard({ view, state, dispatch, ...handlers.current, fallback: wizard.finishFailed, slot: slot.current }),
    [view, state, wizard.finishFailed],
  );
  const reset = useCallback(() => {
    abandon();
    dispatch({ type: 'reset', values: initialValues, currentId: firstStepId(steps, initialValues) });
  }, [abandon, steps, initialValues]);

  return useMemo(() => ({
    ...view,
    ...moves,
    goBack,
    values: state.values,
    visited: state.visited,
    errors: state.errors,
    busy: state.busy,
    dirty: !state.finished && isDirty(state.values, initialValues),
    finish,
    abandon,
    reset,
  }), [view, moves, goBack, state, initialValues, finish, abandon, reset]);
};

export { useWizard };
