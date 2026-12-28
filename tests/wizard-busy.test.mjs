/* @layer tooling-scripts @kind test */
import { createElement as h } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { abandonFinish } from '../src/composites/Wizard/abandon-finish';
import { finishWizard } from '../src/composites/Wizard/finish-wizard';
import { initialWizardState } from '../src/composites/Wizard/initial-wizard-state';
import { withBusy } from '../src/composites/Wizard/Wizard/behavior/with-busy';
import { WizardNav } from '../src/composites/Wizard/WizardNav';
import { wizardMoves } from '../src/composites/Wizard/wizard-moves';
import { wizardReducer } from '../src/composites/Wizard/wizard-reducer';
import { wizardView } from '../src/composites/Wizard/wizard-view';

const STEPS = [
  { id: 'basics', label: 'Basics', busyHint: 'Checking the name...', validate: (v) => (v.name.trim() === '' ? 'Name the profile.' : null) },
  { id: 'mode', label: 'Mode' },
  { id: 'seed', label: 'Seed', when: (v) => v.mode !== 'standard', validate: (v) => (v.seed === '' ? 'Roll a seed.' : null) },
  { id: 'review', label: 'Review' },
];
const VALUES = { name: 'Speedrun seed', mode: 'local', seed: '3fa9c1' };
const ids = STEPS.map((step) => step.id);
const stateAt = (currentId, visited, values = VALUES) => ({ ...initialWizardState(values, currentId), visited });

describe('K1 a forced goTo', { tags: ['critical'] }, () => {
  const movesAt = (currentId, visited, values = VALUES) => {
    const dispatch = vi.fn();
    const state = stateAt(currentId, visited, values);
    return {
      dispatch,
      moves: wizardMoves(wizardView(STEPS, state), dispatch),
      busyMoves: wizardMoves(wizardView(STEPS, { ...state, busy: true }), dispatch),
    };
  };

  it('reaches a step the guards refuse, only when asked', () => {
    const { dispatch, moves } = movesAt('basics', ['basics']);
    moves.goTo('review');
    moves.goTo('review', {});
    moves.goTo('review', { force: false });
    expect(dispatch).not.toHaveBeenCalled();
    moves.goTo('review', { force: true });
    expect(dispatch).toHaveBeenCalledWith({ type: 'go', id: 'review' });
  });

  it('passes an invalid step and a running finish', () => {
    const { dispatch, moves, busyMoves } = movesAt('basics', ['basics'], { ...VALUES, name: '' });
    moves.goTo('seed', { force: true });
    busyMoves.goTo('mode', { force: true });
    expect(dispatch.mock.calls.map(([action]) => action.id)).toEqual(['seed', 'mode']);
  });

  it('still ignores a step that does not exist or is hidden', () => {
    const { dispatch, moves } = movesAt('basics', ['basics'], { ...VALUES, mode: 'standard' });
    moves.goTo('missing', { force: true });
    moves.goTo('seed', { force: true });
    expect(dispatch).not.toHaveBeenCalled();
  });
});

describe('K1 withBusy', { tags: ['critical'] }, () => {
  const api = () => {
    const calls = [];
    const note = (name) => (...args) => calls.push([name, ...args]);
    const wizard = {
      ...wizardView(STEPS, stateAt('mode', ids)),
      values: VALUES,
      visited: ids,
      errors: {},
      dirty: false,
      busy: false,
      goNext: note('next'),
      goBack: note('back'),
      goTo: note('to'),
      finish: () => Promise.resolve(calls.push(['finish'])),
    };
    return { calls, wizard };
  };

  it('returns the same wizard while the app is not busy', () => {
    const { wizard } = api();
    expect(withBusy(wizard, false)).toBe(wizard);
  });

  it('marks the wizard busy and turns the forward moves off', async () => {
    const { calls, wizard } = api();
    const held = withBusy(wizard, true);
    expect(held.busy).toBe(true);
    expect(held.canGoTo('basics')).toBe(false);
    held.goNext();
    held.goTo('basics');
    held.goTo('basics', { force: false });
    await held.finish();
    expect(calls).toEqual([]);
    held.goBack();
    expect(calls).toEqual([['back']]);
  });

  it('lets only a forced goTo through', () => {
    const { calls, wizard } = api();
    withBusy(wizard, true).goTo('review', { force: true });
    expect(calls).toEqual([['to', 'review', { force: true }]]);
  });
});

describe('K1 an abandoned finish', { tags: ['critical'] }, () => {
  const start = () => {
    const state = stateAt('review', ids);
    const slot = { current: null };
    const dispatch = vi.fn();
    const onFinished = vi.fn();
    let settle;
    const onFinish = vi.fn(() => new Promise((resolve) => {
      settle = resolve;
    }));
    const done = finishWizard({ view: wizardView(STEPS, state), state, dispatch, onFinish, onFinished, fallback: 'fallback', slot });
    return { slot, dispatch, onFinish, onFinished, done, settle: (outcome) => settle(outcome) };
  };

  it('aborts the signal of onFinish and drops the late outcome', async () => {
    const run = start();
    const signal = run.onFinish.mock.calls[0][1];
    expect(signal.aborted).toBe(false);
    abandonFinish(run.slot, run.dispatch);
    expect(signal.aborted).toBe(true);
    run.settle({ success: true, id: 'p-7' });
    await run.done;
    expect(run.dispatch.mock.calls.map(([action]) => action.type)).toEqual(['finish-start', 'finish-abandon']);
    expect(run.onFinished).not.toHaveBeenCalled();
  });

  it('leaves a finish that already settled alone', async () => {
    const run = start();
    run.settle({ success: true, id: 'p-7' });
    await run.done;
    abandonFinish(run.slot, run.dispatch);
    expect(run.onFinish.mock.calls[0][1].aborted).toBe(false);
    expect(run.dispatch.mock.calls.map(([action]) => action.type)).toEqual(['finish-start', 'finish-end']);
  });

  it('clears busy in the state', () => {
    expect(wizardReducer({ ...stateAt('review', ids), busy: true }, { type: 'finish-abandon' }).busy).toBe(false);
  });
});

describe('K1 WizardNav while busy', { tags: ['critical'] }, () => {
  const noop = () => undefined;
  const buttons = (isLast) => renderToString(h(WizardNav, {
    isFirst: false, isLast, canGoNext: true, busy: true, onCancel: noop, onBack: noop, onNext: noop, onFinish: noop,
  })).match(/<button[^>]*>/g);

  it('keeps Cancel and Back pressable and spins the primary button', () => {
    for (const isLast of [false, true]) {
      const [cancel, back, forward] = buttons(isLast);
      expect(cancel).not.toContain('disabled');
      expect(back).not.toContain('disabled');
      expect(forward).toContain('disabled');
      expect(forward).toContain('aria-busy="true"');
    }
  });
});
