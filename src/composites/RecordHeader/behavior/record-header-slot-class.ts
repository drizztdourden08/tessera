/* @layer renderer-components @kind logic */
import type { RecordHeaderSlotProps } from '../sub-components/RecordHeaderSlot.type';

const recordHeaderSlotClass = ({ main, content, code, menu, reserved }: RecordHeaderSlotProps): string =>
  ['record-header__slot', main && 'record-header__slot--main', content && 'record-header__slot--content', code && 'record-header__slot--code', menu && 'record-header__slot--menu', reserved && 'record-header__slot--reserved'].filter(Boolean).join(' ');

export { recordHeaderSlotClass };
