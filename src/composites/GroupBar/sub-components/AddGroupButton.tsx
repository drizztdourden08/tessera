/* @layer renderer-components @kind component */
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import type { MenuNode } from '../../DropdownMenu';
import { useAnchorMenu } from '../../FilterBar/behavior/useAnchorMenu';
import { AddMenuButton } from '../../FilterBar/sub-components/AddMenuButton';
import type { AddGroupButtonProps } from './AddGroupButton.type';

const AddGroupButton = (props: AddGroupButtonProps) => {
  const { options, hasChips, onAdd } = props;
  const menu = useAnchorMenu<HTMLButtonElement>('.dropdown-menu');
  const { filters } = useTesseraStrings();
  const items = options.map((option): MenuNode => ({
    id: option.id,
    label: option.label,
    onSelect: () => {
      onAdd(option.id);
      menu.close();
    },
  }));

  return <AddMenuButton menu={menu} label={filters.addGroup} showLabel={!hasChips} menuLabel={filters.groupBy} items={items} />;
};

export { AddGroupButton };
