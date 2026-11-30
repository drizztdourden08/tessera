/* @layer renderer-components @kind types */
import type { MenuNode } from '../../DropdownMenu';
import type { useAnchorMenu } from '../behavior/useAnchorMenu';

interface AddMenuButtonProps {
  menu: ReturnType<typeof useAnchorMenu<HTMLButtonElement>>;
  label: string;
  showLabel: boolean;
  menuLabel: string;
  items: readonly MenuNode[];
}

export type { AddMenuButtonProps };
