/* @layer renderer-components @kind logic */
import type { IconifyIcon } from '@iconify/types';
import { DPAD_GOLD } from '../../icon-sets/input-dpad-arm.constants';
import { ARM_FILL } from './gild-dpad-arm.constants';

const gildDpadArm = (icon: IconifyIcon): IconifyIcon => ({ ...icon, body: icon.body.replace(ARM_FILL, `$1${DPAD_GOLD}`) });

export { gildDpadArm };
