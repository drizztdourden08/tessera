/* @layer renderer-components @kind component */
import type { IframeHTMLAttributes } from 'react';
import { useFrameError } from './behavior/useFrameError';
import type { WebFrameProps } from './WebFrame.type';
import './WebFrame.css';

const WebFrame = (props: WebFrameProps) => {
  const { src, title, sandbox, onLoad, onError, className, ref, ...rest } = props;
  const frameRef = useFrameError(ref, onError);
  const attributes: IframeHTMLAttributes<HTMLIFrameElement> = { ...rest, sandbox, onLoad };
  return <iframe {...attributes} ref={frameRef} src={src} title={title} className={className ? `web-frame ${className}` : 'web-frame'} />;
};

export { WebFrame };
