/* @layer renderer-components @kind component */
import { Button } from '../../../primitives/Button';
import { Icon } from '../../../primitives/Icon';
import { DropdownMenu } from '../../DropdownMenu';
import type { AddMenuButtonProps } from './AddMenuButton.type';

const AddMenuButton = ({ menu, label, showLabel, menuLabel, items }: AddMenuButtonProps) => (
  <>
    <Button
      ref={menu.anchorRef}
      variant="tertiary"
      size="sm"
      className="filter-bar__add"
      icon={<Icon name="plus" />}
      aria-haspopup="menu"
      aria-expanded={menu.open}
      aria-label={label}
      title={label}
      onClick={menu.toggle}
    >
      {showLabel ? label : null}
    </Button>
    {menu.open && items.length > 0 && (
      <DropdownMenu groups={[{ id: 'fields', label: menuLabel, items }]} anchorRef={menu.anchorRef} onClose={menu.close} />
    )}
  </>
);

export { AddMenuButton };
