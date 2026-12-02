/* @layer renderer-components @kind types */
import type { PointerEventHandler, RefObject } from 'react';
import type { ImagePixelated } from '../../primitives/Image/Image.type';

type MediaViewerKind = 'image' | 'video';

type MediaViewerZoom = 'fit' | number;

interface MediaViewerItem {
  id: string;
  kind: MediaViewerKind;
  src: string;
  name: string;
  poster?: string;
}

interface MediaViewerProps {
  open: boolean;
  items: readonly MediaViewerItem[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  startAt?: number;
  pixelated?: ImagePixelated;
  onClose: () => void;
  className?: string;
}

interface NaturalSize {
  width: number;
  height: number;
}

interface StageCentre {
  x: number;
  y: number;
  dx: number;
  dy: number;
}

interface ZoomState {
  zoom: MediaViewerZoom;
  scale: number | null;
  zoomIn: () => void;
  zoomOut: () => void;
  zoomBy: (factor: number, dx: number, dy: number) => boolean;
  toggle: () => void;
  fit: () => void;
  canIn: boolean;
  canOut: boolean;
}

interface PanStart {
  x: number;
  y: number;
  left: number;
  top: number;
}

interface PanHandlers {
  onPointerDown: PointerEventHandler<HTMLElement>;
  onPointerMove: PointerEventHandler<HTMLElement>;
  onPointerUp: PointerEventHandler<HTMLElement>;
  onPointerCancel: PointerEventHandler<HTMLElement>;
}

interface ViewerMediaParams {
  open: boolean;
  items: readonly MediaViewerItem[];
  index?: number;
  defaultIndex: number;
  onIndexChange?: (index: number) => void;
}

interface ViewerMedia {
  stageRef: RefObject<HTMLElement | null>;
  current: number;
  item: MediaViewerItem | undefined;
  natural: NaturalSize | null;
  zoom: ZoomState;
  step: (by: number) => void;
  measure: (size: NaturalSize) => void;
}

interface MediaViewerZoomProps {
  state: ZoomState;
}

interface MediaViewerStageProps {
  item: MediaViewerItem;
  zoom: ZoomState;
  startAt: number;
  pixelated: ImagePixelated;
  natural: NaturalSize | null;
  onNatural: (size: NaturalSize) => void;
  stageRef: RefObject<HTMLElement | null>;
}

interface MediaViewerStepProps {
  onStep: (by: number) => void;
}

interface MediaViewerToolsProps {
  at: number;
  count: number;
  zoom: ZoomState | null;
}

export type {
  MediaViewerItem, MediaViewerKind, MediaViewerProps, MediaViewerStageProps, MediaViewerStepProps, MediaViewerToolsProps,
  MediaViewerZoom, MediaViewerZoomProps, NaturalSize, PanHandlers, PanStart, StageCentre, ViewerMedia, ViewerMediaParams, ZoomState,
};
