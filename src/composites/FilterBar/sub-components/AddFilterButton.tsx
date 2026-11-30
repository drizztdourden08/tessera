/* @layer renderer-components @kind component */
import { useMemo } from 'react';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { toSchemaIndex } from '../../../data/schema/build-schema';
import { addFilterItems } from '../behavior/add-filter-items';
import { createClauseForField } from '../behavior/filter-clause-defaults';
import { useAnchorMenu } from '../behavior/useAnchorMenu';
import { AddMenuButton } from './AddMenuButton';
import { FieldKindIcon } from './FieldKindIcon';
import type { AddFilterButtonProps } from './AddFilterButton.type';

const AddFilterButton = (props: AddFilterButtonProps) => {
  const { schema, fields, excludePaths = [], onAdd } = props;
  const menu = useAnchorMenu<HTMLButtonElement>('.dropdown-menu');
  const { filters, fieldKinds } = useTesseraStrings();
  const taken = useMemo(() => new Set(excludePaths), [excludePaths]);
  const items = addFilterItems(toSchemaIndex(schema).roots(), {
    fields,
    taken,
    onPick: (field) => {
      onAdd(createClauseForField(field));
      menu.close();
    },
    look: (field) => ({ icon: <FieldKindIcon kind={field.kind} />, description: fieldKinds[field.kind] }),
  });

  return <AddMenuButton menu={menu} label={filters.addFilter} showLabel={excludePaths.length === 0} menuLabel={filters.filterBy} items={items} />;
};

export { AddFilterButton };
