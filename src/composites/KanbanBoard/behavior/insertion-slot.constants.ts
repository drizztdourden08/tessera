/* @layer renderer-components @kind data */
import { ITEM_SELECTOR } from '../../reorder/reorder-item.constants';

const RESTING = `${ITEM_SELECTOR}:not([data-lifted='yes'])`;

const CARD_FACE = '.kanban__card';

export { CARD_FACE, RESTING };
