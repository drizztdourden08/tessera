# RecordHeader

The one title line every item uses: a chevron, an icon, a code, a title, badges and a menu, centred in a single row.

Import it from `@drizztdourden08/tessera`. It is also exported from `@drizztdourden08/tessera/composites`.

```tsx
import { RecordHeader } from '@drizztdourden08/tessera';
```

The source is `src/composites/RecordHeader/RecordHeader.tsx`. Its gallery page is Composites · Data views/RecordHeader (`#/story/composites-recordheader--overview`).

## Where the questions lead here

What are you placing? Data. What data are you showing? The title line of an item, with icon, code, badges and actions.

RecordHeader is the shared title line of every item: slots in a fixed order, centred, with no frame of its own.

## Use it when

- An item shows its identity in one line, such as a task with a code, a title, a status badge and an actions menu.
- A Kanban group bar or a Tree row needs the same line as a RecordCard, with no frame around it.

## Use something else when

- The item needs a frame, a fold and a body under its title line. Use [RecordCard](RecordCard.md) instead.
- The line is plain text with no slots. Use [Text](Text.md) instead.
- The item is a catalogue tile with a picture or media. Use [ItemCard](ItemCard.md) instead.

## Rules

- Pass icon, code, title, content and menu to fill the slots; they sit in that order after the chevron, and content sits at the end, next to the menu.
- Pass chevron with expanded and onToggle to show the fold button; leave it out and no button shows. Only the chevron button toggles; a click on the rest of the row does nothing to the fold. controls names the folded element and label replaces the default name.
- Pass menuOnHover to hide the menu slot until the header is hovered or has keyboard focus inside; while hidden it takes no space and showing it overlays the end of the row without shifting anything, and on touch screens it always shows in its own space.
- Pass reserveMenu to keep the menu slot, one 24 px square, when no menu is passed, so the content of headers in a list lines up. With menuOnHover the slot takes no space, reserved or not. The content slot never grows or shrinks.
- Pass chevronOnIcon with an icon to drop the separate chevron slot: the icon shows the fold chevron, open or closed, when the pointer is over the row or the keyboard focus is inside it, and a click on it folds. A mouse click never leaves the chevron showing.
- Every slot is --record-header-slot-height tall (24px) and centred, with the header gap between slots and between the children of the content slot. Pass an icon, an avatar and a menu button no taller than that: icon 16px, avatar size xs (16px), menu button size xs (20px).
- The header has no padding and no surface, so the parent gives them: a card, a Kanban group bar or a tree row.
- Use density row for a compact line and card for a roomy one; it only changes the gap between the slots.
- In a Kanban group bar, pass the fold of renderGroupHeader to chevron: { expanded: fold.open, onToggle: fold.toggle, controls: fold.controls }.
- In a Tree, draw it from renderLabel with density row and no chevron, since the tree has its own twisty.

## Accessibility

- The chevron is a bare button with aria-expanded and, when controls is set, aria-controls; Enter and Space on it toggle. The row has no role of its own.
- The header never wraps. A long title and a long code are cut with an ellipsis, and the content slot shrinks, with only its text cut and never an avatar ring; the chevron, icon and menu keep their size.

## Example

```tsx
import { useState } from 'react';
import { Badge, RecordHeader, TypeMark } from '@drizztdourden08/tessera';

const TaskLine = () => {
  const [open, setOpen] = useState(true);
  return (
    <RecordHeader
      icon={<TypeMark icon="bug" label="Bug" color="violet" variant="outline" />}
      code="ARG-12"
      title="Fix the login redirect"
      content={<Badge variant="inline" value="Open" color="info" />}
      chevron={{ expanded: open, onToggle: () => setOpen(!open), controls: 'task-body' }}
    />
  );
};
```

## Props

- `title` (optional): `ReactNode`.
- `icon` (optional): `ReactNode`.
- `code` (optional): `ReactNode`.
- `content` (optional): `ReactNode`.
- `menu` (optional): `ReactNode`.
- `chevron` (optional): `RecordHeaderChevron`.
- `chevronOnIcon` (optional): `boolean`.
- `menuOnHover` (optional): `boolean`.
- `reserveMenu` (optional): `boolean`.
- `density` (optional): `RecordHeaderDensity`, one of `'row'`, `'card'`.
- `className` (optional): `string`.

## Tokens

It draws on `--duration-fast`, `--ease-standard`, `--record-header-gap-card`, `--record-header-gap-row`, `--record-header-slot-height`, `--record-header-title-min`.
