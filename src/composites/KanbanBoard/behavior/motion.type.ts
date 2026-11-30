/* @layer renderer-components @kind types */
interface FlipBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface FlipEntry {
  box: FlipBox;
  view: { left: number; top: number };
  node: HTMLElement;
  parent: HTMLElement | null;
  next: Node | null;
}

type FlipSnapshot = ReadonlyMap<string, FlipEntry>;

interface FlipTiming {
  slide: KeyframeAnimationOptions;
  fade: KeyframeAnimationOptions;
}

export type { FlipBox, FlipEntry, FlipSnapshot, FlipTiming };
