# WebFrame

A web page shown in a frame that fills its box.

Import it from `@drizztdourden08/tessera`. It is also exported from `@drizztdourden08/tessera/primitives`.

```tsx
import { WebFrame } from '@drizztdourden08/tessera';
```

The source is `src/primitives/WebFrame/WebFrame.tsx`. It has no gallery page yet.

## Where the questions lead here

What are you placing? Data. What data are you showing? A web page in a frame. At what size? At the size of its box.

WebFrame lays the page out at the size of the box; LivePreview draws it at its own size and scales it.

## Use it when

- A screen shows another web page inside itself, at the size of the space it has, such as a help page or a local report.
- The page inside should lay itself out for the width of the box, as a narrow window would.

## Use something else when

- The page is made for one fixed size and must be seen whole in a smaller box, such as a stream overlay. Use [LivePreview](LivePreview.md) instead.
- The content is a video file or a stream. Use [Video](Video.md) instead.

## Rules

- Give title a short name of the page; a screen reader reads it for the frame.
- Give the box a height, since the frame takes the size of its parent.
- Set sandbox for a page you do not trust; without it the page runs with all its rights.
- OnLoad runs when the frame has loaded. A browser rarely reports a failed page, so onError is not a check that the page is healthy.

## Accessibility

- The title is required and is the accessible name of the frame.
- The page inside keeps its own focus order.

## Example

```tsx
import { Box, WebFrame } from '@drizztdourden08/tessera';

const ReportPane = ({ url }: { url: string }) => (
  <Box className="report-pane">
    <WebFrame src={url} title="Run report" sandbox="allow-scripts" />
  </Box>
);
```

## Props

- `src`: `string`.
- `title`: `string`.
- `onLoad` (optional): `() => void`.
- `onError` (optional): `() => void`.
- `ref` (optional): `Ref<HTMLIFrameElement>`.

It also takes the 290 attributes it inherits through `Omit<IframeHTMLAttributes<HTMLIFrameElement>, 'src' | 'title' | 'onLoad' | 'onError'>`.
