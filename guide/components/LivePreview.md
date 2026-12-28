# LivePreview

A live web page drawn at its own page size and scaled down to fit the width of its box.

Import it from `@drizztdourden08/tessera`. It is also exported from `@drizztdourden08/tessera/composites`.

```tsx
import { LivePreview } from '@drizztdourden08/tessera';
```

The source is `src/composites/LivePreview/LivePreview.tsx`. Its gallery page is Composites · Content/LivePreview (`#/story/composites-livepreview--overview`).

## Where the questions lead here

What are you placing? Data. What data are you showing? A web page in a frame. At what size? At its own page size, scaled to fit.

LivePreview keeps the page at one fixed size and scales it; WebFrame lays it out at the size of the box.

## Use it when

- A screen shows what a page of a fixed size looks like, such as a 1920 by 1080 stream overlay in a settings pane.
- The user should see the page live while they change its settings.

## Use something else when

- The page should lay itself out for the size of the box. Use [WebFrame](WebFrame.md) instead.
- A still picture is enough. Use `Image` instead.

## Rules

- Pass width and height as the page size the page is made for, not the size on screen.
- It takes the width of its parent and keeps the ratio of the page; it never draws the page larger than its own size.
- Set checker for a page with see-through areas, so they read as empty.
- A new src loads afresh and shows the loading state again. An empty src shows the error state.

## Accessibility

- The title is required and names the frame for a screen reader.
- Loading is a status with a visible label, and the error sentence is an alert.

## Example

```tsx
import { LivePreview } from '@drizztdourden08/tessera';

const OverlayPreview = ({ url }: { url: string }) => (
  <LivePreview src={url} title="Stream overlay" width={1920} height={1080} checker />
);
```

## Props

- `src`: `string`.
- `title`: `string`.
- `width`: `number`.
- `height`: `number`.
- `checker` (optional): `boolean`. Default `false`.
- `className` (optional): `string`.

## Tokens

It draws on `--c-checker-a`, `--c-checker-b`, `--c-text`, `--checker-size`, `--live-preview-h`, `--live-preview-ratio`, `--live-preview-scale`, `--live-preview-w`, `--space-xs`.
