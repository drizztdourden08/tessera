/* @layer renderer-components @kind types */
import type { IconLook } from '../Icon/Icon.type';
import type { StatusTone } from '../Status/Status.type';
import type { INPUT_ICON_ARMS } from './behavior/input-icon-arms.constants';
import type { INPUT_ICON_FAMILIES } from './behavior/input-icon-families.constants';
import type { INPUT_ICON_NAMES } from './behavior/input-icon-names.constants';

type InputIconFamily = (typeof INPUT_ICON_FAMILIES)[number];

type InputIconName<F extends InputIconFamily = InputIconFamily> = (typeof INPUT_ICON_NAMES)[F][number];

type InputIconSource = { [F in InputIconFamily]: { family: F; name: InputIconName<F> } }[InputIconFamily];

type InputIconArm = (typeof INPUT_ICON_ARMS)[number];

type InputIconPicture = InputIconSource & { arm?: InputIconArm };

type InputIconTone = 'color' | 'theme' | StatusTone;

type GamepadIcons = { readonly [F in InputIconFamily]: Readonly<Record<string, InputIconName<F>>> };

type InputIconEntry = string | { width: number; height: number; body: string };

type InputIconSet<F extends InputIconFamily> = Readonly<Record<InputIconName<F>, InputIconEntry>>;

type InputIconProps = IconLook & InputIconPicture & {
  tone?: InputIconTone;
};

export type {
  GamepadIcons, InputIconArm, InputIconEntry, InputIconFamily, InputIconName, InputIconPicture, InputIconProps, InputIconSet,
  InputIconSource, InputIconTone,
};
