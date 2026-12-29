/* @layer stories @kind types */
import type { IconEffectKind, InputIconArm, InputIconFamily, InputIconTone } from '../../src/primitives';

type InkChoice = 'text' | 'primary' | 'secondary' | 'muted';

type EffectChoice = 'none' | IconEffectKind;

type InputIconArgs = {
  family: InputIconFamily;
  name: string;
  size: number;
  tone: InputIconTone;
  arm: InputIconArm;
  ink: InkChoice;
  label: string;
  effect: EffectChoice;
};

export type { InputIconArgs };
