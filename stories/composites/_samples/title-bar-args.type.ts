/* @layer stories @kind types */
type TitleBarArgs = {
  title: string;
  withLogo: boolean;
  instanceName: string;
  withMenu: boolean;
  withActions: boolean;
  updateAvailable: boolean;
  pulse: boolean;
  concealed: boolean;
  stripConcealed: boolean;
  stripFullscreen: boolean;
  lingerConcealed: number;
  lingerFullscreen: number;
  fullscreenButton: boolean;
  pinButton: boolean;
  minimizeButton: boolean;
  maximizeButton: boolean;
  closeButton: boolean;
};

export type { TitleBarArgs };
