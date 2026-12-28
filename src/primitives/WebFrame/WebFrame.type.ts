/* @layer renderer-components @kind types */
import type { IframeHTMLAttributes, Ref } from 'react';

interface WebFrameProps extends Omit<IframeHTMLAttributes<HTMLIFrameElement>, 'src' | 'title' | 'onLoad' | 'onError'> {
  src: string;
  title: string;
  onLoad?: () => void;
  onError?: () => void;
  ref?: Ref<HTMLIFrameElement>;
}

export type { WebFrameProps };
