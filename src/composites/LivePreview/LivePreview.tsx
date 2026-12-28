/* @layer renderer-components @kind component */
import { useRef } from 'react';
import { Box } from '../../primitives/Box';
import { previewScale } from './behavior/preview-scale';
import { previewVars } from './behavior/preview-vars';
import { useBoxWidth } from './behavior/useBoxWidth';
import type { LivePreviewProps } from './LivePreview.type';
import { LivePreviewSurface } from './sub-components/LivePreviewSurface';
import './LivePreview.css';

const LivePreview = (props: LivePreviewProps) => {
  const { src, title, width, height, checker = false, className } = props;
  const boxRef = useRef<HTMLElement>(null);
  const scale = previewScale(useBoxWidth(boxRef), width);
  const classes = ['live-preview', checker && 'live-preview--checker', className].filter(Boolean).join(' ');

  return (
    <Box ref={boxRef} className={classes} style={previewVars(width, height, scale)}>
      <LivePreviewSurface key={src} src={src} title={title} />
    </Box>
  );
};

export { LivePreview };
