<!-- @layer docs @kind doc -->
# Using Tessera in an app

How an app installs Tessera, themes it and keeps up with it. For how Tessera itself is organised, see `design-system.md`.

The gallery's Core · Setup pages give the short version of each step with code to copy: Setup, TesseraProvider, Building compounds, Building views, and App primitives and composites.

## Install

Tessera is published to GitHub Packages. Point the scope at that registry in the app's `.npmrc`:

```ini
@drizztdourden08:registry=https://npm.pkg.github.com
```

GitHub Packages asks for a token even to read. Put one with the `read:packages` scope in your user `~/.npmrc`, not in the repo:

```ini
//npm.pkg.github.com/:_authToken=<token>
```

Then:

```sh
pnpm add @drizztdourden08/tessera
```

React 19 and React DOM 19 are peer dependencies. The package ships TypeScript and CSS source, not a build: the app's Vite compiles it like its own code.

### Working on Tessera and an app together

With Tessera checked out next to the app, one alias list in the app's `vite.config.ts` makes Vite read the checkout instead of the installed package. It maps every entry of Tessera's `exports`, so each import path keeps working. An entry with types, such as `./config`, is an object, and the alias takes its `default`:

```ts
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const TESSERA = fileURLToPath(new URL('../tessera/', import.meta.url));
const { exports } = JSON.parse(readFileSync(`${TESSERA}package.json`, 'utf8'));

const tessera = Object.entries(exports).map(([path, target]) => ({
  find: new RegExp(`^@drizztdourden08/tessera${path.slice(1).replace('*', '(.*)')}$`),
  replacement: TESSERA + (target.default ?? target).slice(2).replace('*', '$1'),
}));

export default defineConfig({
  resolve: { alias: tessera, dedupe: ['react', 'react-dom'] },
});
```

Run `pnpm install` in the checkout too, since its files import their own dependencies. `dedupe` keeps one copy of React. The alias is for Vite only: `tsc` still reads the types of the installed version, so keep the package installed.

## Import order

Import Tessera's tokens once, first, then the app's own theme:

```ts
import '@drizztdourden08/tessera/tokens.css';
import './theme.css';
```

`tokens.css` puts everything in the cascade layers `ds.base`, `ds.palette` and `ds.semantic`. The app's `theme.css` is unlayered, so anything it sets wins over every Tessera layer, whatever the selector.

## Theming by palette

An app's look is its palette. `theme.css` sets the seeds:

```css
:root {
  --p-primary: #c8a84e;
  --p-secondary: #4a9966;
  --p-tertiary: #9a9aa4;
  --p-on-primary: #000;
  --p-on-secondary: #000;
  --p-on-tertiary: #000;
}
```

The `--p-on-*` seeds are the text colour on a solid fill of that seed. Every colour role derives from the seeds: `--c-primary`, `--c-primary-bright`, `-dim`, `-soft`, `--c-selected`, the secondary and tertiary sets, the surfaces and the text greys. Any role can still be pinned in `theme.css` when the derived value is not the one you want. The surface, sunken, border and strong border roles come from the `--p-surface` seed, which is `--p-tertiary` unless a palette sets it; set it to tint the surface and panel ladder without touching the text greys. A palette can also pin the neutrals themselves with optional seeds, each winning over the derived value when set: `--p-bg`, `--p-panel`, `--p-surface-fill`, `--p-sunken`, `--p-border`, `--p-border-strong`, `--p-text`, `--p-text-dim`, `--p-text-muted` and `--p-text-faint`. Title bars, the status bar and tool frames read `--c-chrome` and `--c-chrome-border`, which follow the surface and its border unless a palette sets `--p-chrome` and `--p-chrome-border`. Every focus ring reads `--c-focus`, which is `--c-primary` unless a palette or `theme.css` pins it. The status seeds (`--p-danger`, `--p-warning`, `--p-info`, `--p-success`) and the tag colours can be set the same way.

To give one part of the page another palette, set its seeds under a `data-palette` selector and put the attribute on that element:

```css
[data-palette="archipelia"] {
  --p-primary: #7c4dff;
  --p-secondary: #ece6ff;
  --p-on-primary: #fff;
  --p-on-secondary: #3b2a7a;
}
```

```tsx
<Box data-palette="archipelia">...</Box>
```

The roles are declared on `:root, [data-palette]`, so they derive again inside that subtree from its own seeds.

### Brand palettes

Tessera ships the palette of each family app, so an app can take its brand's look instead of copying the seeds: `@drizztdourden08/tessera/palettes/rotp.css`, `archipelia.css`, `brock.css`, `bxel.css` and `chronoki.css`. Each one sets the seeds under `[data-palette="<app>"]`. Import it once and put the attribute on the root, or on any part of the page:

```ts
import '@drizztdourden08/tessera/palettes/brock.css';
document.documentElement.dataset.palette = 'brock';
```

A palette change in Tessera then reaches the app with a normal upgrade. The palettes sit in the `ds.palette` layer, so seeds an app sets in its unlayered `theme.css` win whatever the import order.

There is no light or dark switch, because an app's look is its branding and its palette sets it. Tessera has one set of neutrals, dark, and each palette paints its accents over them.

## Tokens

App CSS uses tokens, never raw values: `var(--space-md)`, not `12px`; `var(--c-text-dim)`, not a hex. The families:

| Prefix | What |
|---|---|
| `--p-*` | palette seeds and the ramps built from them |
| `--c-*` | colour roles: surfaces, text, borders, accents, status |
| `--space-*`, `--size-*` | gaps and padding, fixed sizes |
| `--radius-*`, `--border-*`, `--shadow-*` | corners, borders, shadows |
| `--text-*`, `--weight-*`, `--leading-*`, `--tracking-*`, `--font-*` | type |
| `--duration-*`, `--ease-*`, `--transition-*` | motion |
| `--z-*`, `--opacity-*` | stacking and opacity |
| `--brand-*` | each brand's gradient and backdrop |

Each palette also sets a dark gradient pair from its own hues, `--p-gradient-dark-from` and `--p-gradient-dark-to`, read as `--c-gradient-dark-from` and `--c-gradient-dark-to`. It is the ground of the splash, and of any other full dark surface that wants the brand behind it. An app theme that changes the seeds sets the pair too, dark enough that `--c-text-dim` stays at 4.5:1 on it.

The pair is not drawn with a white glow in its centre. `tokens.json` lists it as `gradientDarkFrom` and `gradientDarkTo`.

Each palette also sets its own status seeds, `--p-success`, `--p-warning`, `--p-danger` and `--p-info`: green, amber, red and blue, tuned to its surfaces and kept apart from its primary and secondary. A part that means a status reads `--c-success`, `--c-warning`, `--c-danger` or `--c-info` and their steps, never an accent, so a success reads green in every palette. Each tone and its `-bright` step reach 4.5:1 as text on the surfaces and on the tone's own `-dim` and `-soft`, and the tone reaches 3:1 as an icon or border; a test holds this for every palette. An app theme that changes the status seeds keeps the same ratios. `tokens.json` lists them as `success`, `warning`, `danger` and `info`.

The gallery's Colours and Tokens sections show every token with its value.

`tokens.json` (`@drizztdourden08/tessera/tokens.json`) holds the same theme as plain values, for code that cannot read CSS custom properties, such as an Electron main process or a native splash window. `brands.<app>` holds each brand's gradient and backdrop, `theme.dark` the main colours as opaque hex, `theme.radius` and `theme.space` the scales, and `palettes.<palette>` the colours for each palette. `splash-tokens.css` sets the same values as literal custom properties, for a static page that loads before the app, and `splash.css` adds the classes that page draws with: a centred stage, a mark, a title, a status line and its detail, buttons, a progress bar that fills or sweeps, and the version, all on the dark gradient pair, which `theme.dark` also holds as `gradientDarkFrom` and `gradientDarkTo` (the Static splash page of the gallery shows them). The `Splash` component draws the same classes from React, so an app can show the splash again, or take over from the static page with no jump. The static page shows its mark as an image, so point it at the dark ground file of the brand, `brand/dark-ground/<app>.svg`; `Splash` gives a `BrandMark` or `Logo` inside it the same dark ground look by itself. An app with its own mark draws it for the gradient, with every shape at 3:1 or more against it.

The faces ship in `fonts/` and load with `tokens.css`, so a page reads the `.woff2` files through the CSS. A tool that cannot read WOFF2, such as resvg drawing an SVG to a PNG, takes the TrueType copy beside the title face: `@drizztdourden08/tessera/fonts/chakra-petch/chakra-petch-latin-600-normal.ttf` for titles, and `chakra-petch-latin-700-normal.ttf` for the display title. Each holds the same Latin glyphs as its `.woff2`. The 600 file names its family `Chakra Petch SemiBold`, and the 700 file `Chakra Petch`.

## TesseraProvider

An app that draws some parts its own way hands them to `TesseraProvider` once, at the root. It takes eight overrides, each optional:

| Override | Replaces |
|---|---|
| `spinner` | the loading spinner, also inside buttons and fields |
| `writeText` | what every copy button calls |
| `imagePlaceholder` | what `Image` shows while loading, broken or empty, framed or not |
| `strings` | Tessera's wording, whole or key by key |
| `errorFallback` | the crash screen of `ErrorBoundary` |
| `emptyArt` | the art of `EmptyState` |
| `portalDocument` | the document portals render into |
| `icons` | the icon set behind `Icon` names |
| `paletteTransition` | `false` turns off the cross-fade of `useSwitchPalette`; call the hook with the palette change inside `flushSync` |

Keep the overrides object a module constant. A new object on each render makes every Tessera component below it render again.

```tsx
const OVERRIDES: TesseraOverrides = { spinner: AppSpinner, strings: { common: { cancel: 'Annuler' } } };

createRoot(root).render(
  <TesseraProvider overrides={OVERRIDES}>
    <App />
  </TesseraProvider>,
);
```

Every Tessera component below the provider uses the overrides, including the ones in portaled dialogs. A provider inside another one keeps the outer overrides and replaces only the ones it names.

An app part reads the same wording and clipboard as the Tessera parts beside it, so it never keeps a copy of either:

- `useTesseraStrings()` gives the whole string table with the overrides merged in, every group included: `common`, `fields`, `panels` and the rest. `TESSERA_STRINGS` holds the defaults.
- `useCopy()` gives `{ copied, copy }`. `copy(text)` writes through the `writeText` override and sets `copied` for a moment, as every Tessera copy button does.

```tsx
const CopyLogButton = ({ text }: { text: string }) => {
  const { copied, copy } = useCopy();
  const { common, panels } = useTesseraStrings();
  return <Button onClick={() => void copy(text)}>{copied ? common.copied : panels.copyAll}</Button>;
};
```

## Links and the router

Links are not an override. `Link` draws them:

- `Link` draws a URL in the Tessera look. `external` opens it in a new tab.
- `navigate` makes it a route in the app. It still renders a real `href`, so middle click and Copy link work, and a plain click calls `navigate(href)` instead of loading the page.

Wrap `Link` once in an app compound that passes the router's navigate, then use that compound everywhere:

```tsx
const AppLink = (props: Omit<LinkProps, 'navigate'>) => {
  const navigate = useNavigate();
  return <Link {...props} navigate={navigate} />;
};
```

## Import paths

| Path | Holds |
|---|---|
| `@drizztdourden08/tessera` | everything below, from one place |
| `/primitives` | tier 1: layout, text, icons, buttons, inputs, feedback, `TesseraProvider` |
| `/composites` | tier 2: dialogs, menus, navigation, tables, wizards, widgets |
| `/primitives/<Folder>`, `/composites/<Folder>` | one component or hook folder and only what it imports, for example `/primitives/Button` or `/composites/DataTable` |
| `/data` | the headless schema, table, filter and view-state engine |
| `/brand` | logos, wordmarks, mascots and brand data |
| `/color-picker`, `/color-picker-popover` | the colour pickers |
| `/field-kits` | the editor and filter control for each field type, and `registerFieldKit` for new ones |
| `/tokens.css` | every token, imported once |
| `/tokens.json`, `/splash-tokens.css` | the theme as plain values |
| `/splash.css` | the static splash kit: plain CSS classes for a page that loads before the app |
| `/focus-ring.css` | one class, `.focus-ring-inset`, that draws the focus outline inside an element's box on keyboard focus |
| `/visually-hidden.css` | one class, `.visually-hidden`, that hides an element from sight and keeps it for screen readers |
| `/brand/*` | the brand files: SVG marks, icons, PNGs and `.ico` |
| `/fonts/*` | the font files: `.woff2` for pages, and a `.ttf` of the title face for tools that cannot read WOFF2 |
| `/config` | `loadTesseraConfig` and `findTesseraConfig`, for Node tools that read `tessera.config.json` |
| `/tessera.config.schema.json` | the schema of `tessera.config.json` |

The colour pickers and the field kits have their own paths so an app that never uses them never loads them.

### One component per import

`/primitives` and `/composites` load every component of the tier, about 5000 modules once a bundler or a test runner has followed them. A folder path loads one component and the folders it uses. `@drizztdourden08/tessera/primitives/Button` resolves to `src/primitives/Button/index.ts`, and `@drizztdourden08/tessera/composites/DataTable` to `src/composites/DataTable/index.ts`. The group barrels resolve the same way, for example `/primitives/layout-exports`, as do the composite kits such as `/composites/selection` and `/composites/wheel-step`.

Use the folder path in test files and in any module that needs one or two components, since a test run that imports the whole barrel pays for the whole barrel on every file. The names are the same as in the barrel, so moving an import between the two changes nothing else. A folder that has no `index.ts` (the shared helpers such as `dom` and `media`) has no path.

## Window drag regions

In a frameless window, mark the parts the user drags the window by with `data-app-region="drag"`, and nothing else: no `-webkit-app-region` in app CSS. `tokens.css` turns the attribute into the region and gives three things for free:

- every button, link, input, select, textarea, label, summary, element with a button, link, tab or menu item role, editable element and focusable element inside a drag region stays clickable (`no-drag`), so a new control in a title bar works with no extra rule;
- `data-app-region="no-drag"` lifts the region from anything else inside it;
- while a popup is open, every drag region turns `no-drag`, so a click on the title bar reaches the page and closes the popup.

WindowTitleBar uses it.

## Common needs

Most needs already have a part. Check this table before writing app CSS or a new compound.

| Need | Use |
|---|---|
| Show an error or a warning in a page | `Callout` with `tone="danger"` or `tone="warning"` |
| A bulleted or numbered list | `List` with `ListItem` |
| A small read-only table of facts | `Table` with `TableSection`, `TableRow` and `TableCell` |
| A mascot or guide that speaks, with a tail toward it | `SpeechBubble` with `pointer` |
| Search a list | `SearchInput`, or `FilterBar` for search and filters together |
| Row buttons always visible | `actionVisibility="always"` on `ListItemRow` |
| Colour log lines by type | `kinds` on `LogPanel`, with `tone` and `toneMessage`: a text tone, a tag tint or a hex colour |
| A password field | `PasswordInput` |
| Equal columns that wrap | `Grid` with `minColWidth` |
| Label and value facts, on a line or in rows | `FactsPanel` with `layout`, or `StatRow` |
| A date or a time, such as 5 minutes ago or Today, 21:40 | `DateText` with `format`; `formatDate` for text outside React; `SchemaConfig.dates` for a DataTable column |
| Steps of a process | `Stepper` |
| A count after a heading | `count` on `SectionHeader` or `ListItemList` |
| A count that shows nothing at 0 | `hideZero` on `Badge`, `Tabs`, `Card`, `SectionHeader` or `HeaderAnchorNav` |
| Quiet, error or code text | `tone`, `mono` and `numeric` on `Text` |
| A whole screen with nothing in it yet | `EmptyState` with `size="hero"`, `title`, `action` and `hint` |
| A blank record or list item to start a create form from | `blankValue(field)` from `/data`: each required field at its empty value |
| The identity field RecordEditor keeps read only | `IDENTITY_PATH`, the path `id` |
| Two scroll boxes that follow each other | `scrollTo` and `onScroll` on `ScrollArea`; `createScrollSyncController` for a box that is not a ScrollArea, or in a test |
| Rows of a log the user picks to copy | `selectedIds` and `onSelectionChange` on `LogPanel` |
| A list and detail split by share, with a detail that folds | `listRatio` and `detailCollapsible` on `ListDetailLayout` |
| Stars for a score, or a star picker | `Rating`, with `count` and `showValue`; `onChange` makes it the picker |
| A few featured items that turn in one banner | `Carousel` with `turnEvery`, its slides any node such as a `Hero` |
| A picture or a video opened large, with zoom | `MediaViewer`, with `items` for arrows through a set |
| Small form parts for a whole panel, such as an inspector | `DensityScope` with `density="compact"` around the panel |
| Log messages of one kind in semibold or in capitals | `strong` or `uppercase` on that kind in the `kinds` of `LogPanel` |
| An informational window with no tools, such as About or credits | `InfoScreen`: a small dialog sized to its content; `size="info"` on `ScreenWindow` for one built by hand |
| A hub window whose floating switch already names the page, with no title row | `titleRow={false}` on `ScreenWindow`: a round X on the top right corner |
| A window the user can unlock, move and resize, and lock back to the centre | `movable` with `titleRow={false}` on `ScreenWindow`, and `storageKey` to remember it |
| A studio screen: a list, an editor and an inspector, with Save and Export on top | `StudioLayout`, with `bar`, `start`, `end` and `toolbar` |
| A side panel with a heading that drags wider or narrower and folds to a rail, by its button or by dragging it narrower than its minimum | `SidePanel`, with `side="end"` for one on the right and the same `minWidth` and `maxWidth` for one that keeps its width |
| An editor, a canvas or a log with its tools on its top edge | `ToolFrame`, with `toolbar` |
| Tools in groups, each under a small label | `ToolGroups` |
| A toolbar of one row of small tools, the group names hidden | `compact` on `ToolGroups`, `compactToolbar` on `StudioLayout` |
| Delete a row at once, with an Undo for a few seconds | `undoDelete` on `ItemList`, and `deleteKey` for the Delete key |
| Buttons of your own on each row of a list, such as Load | `rowActions` on `ItemList` |
| A list that shows six rows and scrolls the rest, its header fixed | `maxRows` on `ItemList` |
| Run something when a toast goes, such as the delete behind an Undo | `onClose` on `toast()`, told `expired`, `dismissed`, `action` or `replaced` |
| A rename box of your own: Enter keeps, Escape cancels, leaving keeps | `useNameEdit` |
| New that cannot run yet, greyed out with the reason on hover and focus | `newDisabled` on `ItemList`, a string for the reason |
| Ctrl+Z for an action of your own, such as a load or a save over | `undo` on `toast()`, or `useUndo().push` for one with no toast |

### A rename box of your own

`useNameEdit({ name, onKeep, onUndo, allowEmpty, canKeep })` is the rename logic ItemList, DataTable headers and InlineCreateForm share. It returns `{ draft, setDraft, ready, keep, onKeyDown, onBlur }`: Enter keeps the trimmed name when `ready`, Escape calls `onUndo`, and leaving the box keeps it unless a key already ended the edit. An empty name is never ready unless `allowEmpty` is set, so call `onUndo` yourself on blur when you want an empty box to cancel.

```tsx
const SaveName = ({ name, onEnd }: { name: string; onEnd: (next: string | null) => void }) => {
  const edit = useNameEdit({ name, onKeep: (next) => onEnd(next === name ? null : next), onUndo: () => onEnd(null) });
  return (
    <TextInput
      aria-label="Save name"
      value={edit.draft}
      onChange={(event) => edit.setDraft(event.target.value)}
      onKeyDown={edit.onKeyDown}
      onBlur={edit.ready ? edit.onBlur : () => onEnd(null)}
      autoFocus
    />
  );
};
```

### One Ctrl+Z for the app

`useUndo()` returns `{ push, undo, latest }`, one stack per document. `push({ label, undo, expires, within })` adds a step and returns the function that drops it; the steps a component pushed drop when it unmounts. Ctrl+Z or Cmd+Z undoes the latest step, one a press, unless focus is in a text box, which keeps its own undo. A step with `within`, a ref to a region, runs only while focus is inside that region; ItemList puts its waiting deletes there, so Ctrl+Z reaches them from the list. `toast({ undo })` draws Undo and keeps its step while the toast shows: Ctrl+Z runs it and closes the toast with `action`, and a toast that goes for any other reason takes its step with it. `undo()` runs the latest step from a menu, and `latest()` gives its label.

```tsx
const loadSave = (id: string) => {
  const before = captureGame();
  load(id);
  toast({ id: 'save-loaded', message: 'Save loaded.', duration: 8000, undo: () => restoreGame(before) });
};
```

## The gallery

In a Tessera checkout, `pnpm storylite` serves the gallery on `http://localhost:4400`. Every part has an Overview page: what it is for, its variants, its states, a playground with controls, and the code to copy. The logo buttons at the top of the menu redraw every page in each app's palette. Look there first before building something.

## tessera.config.json

Tessera's tools run from `node_modules`, so they cannot guess where an app keeps its own parts. `tessera.config.json` tells them. `tessera new`, the standards extension and any other Tessera tool read it.

Put the file at the root of the repo: next to `pnpm-workspace.yaml` in a monorepo, next to `package.json` otherwise. A tool looks for it in the folder it runs in, then in each folder above, and takes the first one it finds. It stops at the top of the repo, the folder with `.git` or `pnpm-workspace.yaml`, so a stray file in a parent folder is never read. Every path in it is relative to the file.

A new single-app repo starts with only the schema line, which gives the editor its hints:

```json
{
  "$schema": "./node_modules/@drizztdourden08/tessera/tessera.config.schema.json"
}
```

Every key is optional:

| Key | What it says | Default |
|---|---|---|
| `package` | the workspace package that holds the shared parts, such as `@archipelia/design` | none |
| `parts.primitives` | the app primitives | `src/primitives` |
| `parts.composites` | the app composites | `src/composites` |
| `parts.compounds` | the compounds | `src/compounds` |
| `parts.views` | the views | `src/views` |
| `layer` | the `@layer` tag `tessera new` writes at the top of each file of an app part, such as `renderer-shell` | `renderer-app` |
| `stories` | the gallery stories | `stories` |
| `theme.css` | the theme stylesheet | `src/theme.css` |
| `theme.palette` | the `data-palette` name of the app palette | none |
| `guide.usage` | `report` lists what the usage check finds and passes; `enforce` fails on it | `report` |
| `guide.out` | the folder `tessera guide` writes the app guide to | `guide` |
| `guide.tree` | the module whose `APP_TREE` adds the app branches to the decision tree | none |
| `guide.tsconfig` | the `tsconfig.json` the usage check reads every part with | the nearest one above each part |
| `guide.parts` | the module `tessera guide` writes with the part names, added to `TesseraApps` | none |
| `gallery` | `title`, `port` and `review` of the StoryLite gallery, read only when `@storylite/storylite` is installed | none |
| `overrides` | the file that builds the app `TesseraOverrides` | none |
| `apps` | settings per app, below | none |

Each `parts` entry takes a folder, a glob, or a list of them. `tessera new` writes into the first one, and `--into <folder>` picks another one of the list.

A key the schema does not know, or a value of the wrong type, stops the tool with an error that names the key, such as `"gallery.port" is a string; it takes a whole number`.

### A monorepo

In a monorepo, the shared parts live in one workspace package, `packages/design`, named `@<scope>/design`. The compounds, the rare app primitives and composites, the stories and the theme sit there. Each app keeps its own views in its own folder.

```text
pnpm-workspace.yaml
tessera.config.json
packages/design/          @archipelia/design
  src/primitives/
  src/composites/
  src/compounds/
  src/theme.css
  stories/
apps/desktop/
  src/views/
apps/web/
  src/views/
```

```json
{
  "$schema": "./node_modules/@drizztdourden08/tessera/tessera.config.schema.json",
  "package": "@archipelia/design",
  "parts": {
    "primitives": "packages/design/src/primitives",
    "composites": "packages/design/src/composites",
    "compounds": "packages/design/src/compounds"
  },
  "stories": "packages/design/stories",
  "theme": { "css": "packages/design/src/theme.css", "palette": "archipelia" },
  "apps": {
    "apps/desktop": { "parts": { "views": "apps/desktop/src/views" } },
    "apps/web": { "parts": { "views": "apps/web/src/views" } }
  }
}
```

Each key of `apps` is an app folder. Its value changes the settings above for a tool run inside that folder: objects merge key by key, and any other value replaces. Most apps set only `parts.views`, since the other parts are shared. Inside an app, the default views folder and theme file are that app's own `src/views` and `src/theme.css`.

### Reading it from a tool

`@drizztdourden08/tessera/config` reads the file from Node, with types:

```ts
import { findTesseraConfig, loadTesseraConfig } from '@drizztdourden08/tessera/config';

const config = loadTesseraConfig(process.cwd());
config?.parts.views; // absolute folders, the app ones when run inside an apps entry
```

`loadTesseraConfig` returns `undefined` when there is no file. Otherwise every path is absolute, every default is filled in, `root` is the folder of the file, and `app` is the app folder when the search started inside an `apps` entry. `findTesseraConfig` returns the path of the file alone.

### The standards extension

Tessera declares an extension for `@drizztdourden08/standards`, so an app that uses both gets it with no setup. From `tessera.config.json` it checks for `Name.usage.ts` in each part folder under `parts`, passes the primitives folders as `primitivesGlobs` to ESLint (only primitives may write raw HTML), and passes `theme.css` as a token file to stylelint. It reads the config at lint time from the root or package the standards factory passes, and a broken config shows as a structure finding instead of stopping the lint.

Its structure check also runs the usage check below on the parts of the package it checks. In `report` mode what it finds prints as notes and the check passes, a missing usage file included; in `enforce` mode each one is a finding.

It also adds four lint rules, in Tessera and in every app that installs it:

| Rule | Tool | What it refuses |
|---|---|---|
| `tessera/no-disabled-text` | stylelint | `color`, `caret-color` or `-webkit-text-fill-color` set to `--c-text-disabled` outside a disabled selector, under 2:1 on the surface; text takes `--c-text-faint` |
| `tessera/no-tessera-internals` | stylelint | a selector that names a class of a Tessera part, such as `.log-panel__tag` or `.stat-row__value`, from any stylesheet outside the Tessera package; ask for a prop or a token instead. The list of parts is read from the Tessera stylesheets, so it follows every new part |
| `tessera/no-icon-button-child` | ESLint | an `<Icon>` written as a child of `<Button>`; pass it as `icon`, or use `IconButton` for a button with only an icon |
| `tessera/prefer-named-input` | ESLint | `<TextInput type="password">` or `type="search"`; use `PasswordInput` or `SearchInput` |

## Usage rules for app parts

Every part in the `parts` folders of `tessera.config.json` has a `Name.usage.ts` in the same shape as a Tessera part, and the same checks run on it. `tessera new` writes one with each part.

`tessera check` checks the usage files of the app it runs in. In a Brock app, run `brock tessera check`. From the repo root it covers the root `parts` and the views of every `apps` entry; inside an app folder, the parts that app sees. It checks that:

- every part has a usage file, with every field filled;
- no field still holds a sentence `tessera new` wrote;
- each `avoidWhen.use` names a Tessera export or a part of the app;
- each `tree.path` follows the Tessera tree or the app tree down to an answer, and each answer the app tree adds leads to a part;
- each example type-checks against the app;
- `propsHash` matches the props in the code. When it does not, the finding gives the hash to set once the usage is read again.

`guide.usage` decides what a finding does. In `report` mode `tessera check` lists every finding and exits 0; in `enforce` mode any finding makes it exit 1. Start in `report`, fill the usage files, then switch to `enforce`.

`tessera guide` runs the same check, then writes the app guide to `guide.out`. Its `README.md` sends the reader to the Tessera guide in `node_modules/@drizztdourden08/tessera/guide/` first. Then come `decide.md` with the answers the app adds, `index.md` with every app part, a page per part and `registry.json`. A part whose usage still holds a sentence from `tessera new` gets no page. An alternative that names a Tessera part links to its Tessera page.

The check reads the props and the examples with TypeScript, so the app needs `typescript` installed. Each part is read with the nearest `tsconfig.json` above it, or with `guide.tsconfig`. An example is checked as a file in a `.guide-examples` folder beside the app views, so `../SaveList` reaches the view `SaveList`. A part in another workspace package is checked beside its own folder and imports from that package: the `name` of its nearest `package.json`, plus the entry of its `exports` whose file sits in the folder closest above the part, such as `@brock/input/renderer`. A relative path is used only when the part and the views share a package. A usage file and the tree module import types only: the check runs them without the app bundler.

In the Tessera repo, `pnpm guide --check` runs the same checks on Tessera's own parts.

### The app tree

`guide.tree` names a module that adds app branches to the Tessera decision tree. It exports `APP_TREE`, a list of branches. `at` lists the answers that lead to a question of the Tessera tree, `[]` for the first question. `answers` holds the new answers to that question: `null` for an answer that leads to parts, or a new question with its own answers.

```ts
// packages/design/src/guide/tree.ts
import type { AppTree } from '@drizztdourden08/tessera';

const APP_TREE = [
  {
    at: [],
    answers: {
      'a saved game': {
        question: 'What about the save?',
        answers: { 'one save': null, 'the list of saves': null },
      },
    },
  },
  { at: ['data'], answers: { 'a game log': null } },
] as const satisfies AppTree;

declare module '@drizztdourden08/tessera' {
  interface TesseraApps {
    archipelia: { parts: 'SaveSlot' | 'SaveList' | 'GameLog'; tree: typeof APP_TREE };
  }
}

export { APP_TREE };
```

The check refuses an answer the question already has and an `at` that does not end on a question. `tessera new --tree "a saved game > one save"` and the tree prompt of `tessera new` take the app answers too.

### App names and app answers in the types

`ComponentUsage` types `avoidWhen.use` and `tree.path` with the Tessera names and tree. The app adds its own once, by declaration merging into `TesseraApps`, as in the module above. Each key holds the `parts` of one package or app and the `tree` it adds; the names and answers of every key join, so two packages never clash. A usage file stays the same as in Tessera: it imports `ComponentUsage` from `@drizztdourden08/tessera` and ends with `satisfies ComponentUsage`. The module that merges must be in the tsconfig of every package whose usage files name those parts.

`tessera guide` writes the part names for you when `guide.parts` names a module, at the root for the root `parts` and in each `apps` entry for its views. It lists every part in the folders of that scope, sorted, under the `name` of the nearest `package.json`, so a new view needs no hand edit. The module opens with `import type {} from '@drizztdourden08/tessera';`, so it adds the names on its own, even in an app that imports only a subpath such as `@drizztdourden08/tessera/composites`. A scope with no parts gets `parts: never`, so the module never keeps names of parts that are gone. Leave `parts` out of the tree module then: it keeps only `tree`. `tessera check` reports the module once it falls behind the folders. Keep it in the tsconfig of the usage files, as above, and list it as a knip entry, since nothing imports it.

```json
{
  "guide": { "usage": "enforce", "parts": "packages/design/src/guide/parts.type.ts" },
  "apps": { "apps/desktop": { "guide": { "parts": "apps/desktop/src/guide/parts.type.ts" } } }
}
```

### Usage examples and knip

A usage file is a knip entry, but its `example` is a string, so knip never sees the imports in it, and a part only the example imports shows as unused. `usageExampleImports` from `@drizztdourden08/tessera/config` is a knip compiler for `.ts` files: in a `Name.usage.ts` file it adds the imports of the example as re-exports under names nothing else uses, and it leaves every other file as it is. It needs a knip config in JavaScript, since a function does not fit in `knip.json`:

```js
// knip.config.mjs
import { usageExampleImports } from '@drizztdourden08/tessera/config';

export default {
  entry: ['src/main.tsx', 'src/views/*/*.usage.ts'],
  project: ['src/**/*.{ts,tsx}'],
  compilers: { ts: usageExampleImports },
};
```

## Creating a part with the tessera command

The package ships a `tessera` command. `tessera new` writes a component folder in the shape `standards structure --check` expects, with a usage file and a gallery story, and prints what to fill in next. In a Brock app, run it through the Brock command line, which forwards every argument:

```sh
brock tessera new compound SaveSlot
brock tessera new view SaveList --group Saves
brock tessera new primitive HelpWebview --yes
```

In a repo with its own command, use that one, as in `archipelia tessera new view Inventory --group Game`. Outside Brock, `pnpm exec tessera` runs the same commands.

In the Tessera repo, `pnpm tessera new primitive QuestBanner --group Layout` runs the same command. The same `pnpm tessera` runs the thread commands from `@drizztdourden08/standards` (`launch`, `worktree`, `pr`, `release`, `ci`, `replay`), which work only there. `pnpm tessera launch main none --target storylite` serves the catalogue on port 4400, and `pnpm tessera launch <worktree> none --target storylite` serves it on the worktree's own port and prints the URL.

It reads `tessera.config.json` to know where it runs and where each kind goes. Tessera must be installed in the app or at the root of the repo. A view goes to the `parts.views` of the app it runs in. With no `tessera.config.json`, it takes the nearest `package.json` that lists Tessera, writes to the default folders and prints a hint to add the file. The default folders:

| Kind | In an app | In the Tessera repo |
|---|---|---|
| `compound` | `src/compounds/<Name>/` | refused: a compound belongs to an app |
| `view` | `src/views/<Name>/` | refused: a view belongs to an app |
| `primitive` | `src/primitives/<Name>/`, after a warning | `src/primitives/<Name>/` |
| `composite` | `src/composites/<Name>/`, after a warning | `src/composites/<Name>/` |

It refuses a name already taken in any `parts` folder. The story goes under the `stories` folder, in `<kind>s/`, and imports the part by its relative path. With no `stories` set in `tessera.config.json` or in the app entry, that folder is `stories/` in the package that holds the part.

Each folder gets `<Name>.tsx` built from `Box` and `Text`, `<Name>.type.ts` with its props, `<Name>.css` with tokens only, `index.ts` and `<Name>.usage.ts`. Every field of the usage file holds a sentence that says what to write there: replace each one. Until then `tessera check` lists the field. `propsHash` matches the props it writes; change the props and `tessera check` gives the new hash (`pnpm guide --check` in Tessera).

In Tessera it also exports the part from its tier barrel, adds its entry to `.storylite/catalogue-*.constants.ts` and its icon to `.storylite/sidebar-icons.constants.ts`, writes an Overview story from the gallery template, then runs `pnpm guide`. In an app, it writes the story when the package that holds the part lists `@storylite/storylite`. When `stories` is set, it also writes it when the repo root or the package that holds the `stories` folder lists StoryLite. A part in a workspace package with no StoryLite and no `stories` setting gets no story.

An app primitive or composite starts with a warning: most primitives and composites belong in Tessera, so build it there unless only this app will ever need it. The command then asks to confirm. Without a terminal it stops unless `--yes` is given.

| Option | What it does |
|---|---|
| `--group <group>` | the gallery group of its page, such as `Layout`. In Tessera it asks when this is left out |
| `--tree <path>` | where the part sits in the decision tree of `guide/decide.md`, the answers joined by `>`, such as `"actions > one action > a visible word"`. Left out, it asks in a terminal; with no answer picked, the part is a building block |
| `--into <folder>` | the folder to write in, when `tessera.config.json` lists more than one for the kind |
| `--layer <name>` | the `@layer` tag of the files of an app part, such as `renderer-shell`. Left out, it takes `layer` from `tessera.config.json` or the app entry, else `renderer-app`. Tessera parts always take `renderer-components` |
| `--icon <name>` | the Lucide icon of its gallery page in Tessera, `component` by default |
| `--yes` | creates an app primitive or composite without asking |
| `--dry-run` | lists the files it would write and change, and writes nothing |

Other tools run the same commands through `@drizztdourden08/tessera/cli`: `runTessera(['new', 'compound', 'SaveSlot'], { cwd })` and `runTessera(['check'], { cwd })` resolve to the exit code. `brock tessera` is built on it, so `brock tessera check` and `brock tessera guide` reach them too.

## Upgrading

`release-notes/v<version>.md` says in plain sentences what each version changes for an app, and is the body of its GitHub release. `CHANGELOG.md` lists what changed in each version. `MIGRATION.md` explains each breaking change and what a consuming app does about it. `RENAMES.json` is the machine-readable part: every renamed custom property, component, prop, prop value and CSS class, every removed export, and every export that moved between entry points, grouped by the release it shipped in. When upgrading, replay each release between the old and the new version, oldest first, longer keys first inside a map. `brock upgrade` does this for a Brock app.

A release's `moves` maps an export to the entry points it left and joined, as subpaths of the package `exports`, under its name after that release's renames: `"CopyButton": { "from": "primitives", "to": "composites" }` means an import of `CopyButton` from `@drizztdourden08/tessera/primitives` now comes from `@drizztdourden08/tessera/composites`. Replay the moves after the renames of the same release. An import from the package root never moves. Each type that moves with its part has its own entry. A change that moves a public export to another entry point adds it to `moves` in the release named `next`, and the test of `RENAMES.json` checks that the name is exported from its new entry point.

## Asking for a missing part

Check the gallery first: the part may exist under another name. If Tessera has no part for what you need, open an issue on the Tessera repository. Say what the part is for, which app needs it, and sketch its props. Until it ships, build it in the app from Tessera primitives, as a compound, so it moves over with little change. Do not copy a Tessera component into the app to change it: ask for the prop instead.
