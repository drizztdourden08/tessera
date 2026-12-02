/* @layer renderer-components @kind data */
const ZOOM_STEPS: readonly number[] = [1, 2, 4, 8, 16];

const WHEEL_ZOOM_RATE = 0.0015;

const PINCH_BOOST = 4;

const LINE_DELTA_PX = 16;

const SAME_SCALE = 1e-6;

const NEAR_FIT = 1e-3;

const DIALOG_SELECTOR = '[role="dialog"]';

const KEYS_LEFT_TO_CONTROL = 'video, input, textarea, select, [role="slider"], [contenteditable="true"]';

export { DIALOG_SELECTOR, KEYS_LEFT_TO_CONTROL, LINE_DELTA_PX, NEAR_FIT, PINCH_BOOST, SAME_SCALE, WHEEL_ZOOM_RATE, ZOOM_STEPS };
