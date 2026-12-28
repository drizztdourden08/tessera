/* @layer renderer-components @kind component */
import { Box } from '../../../primitives/Box';
import { Spinner } from '../../../primitives/Spinner';
import { useTesseraStrings } from '../../../primitives/TesseraProvider/behavior/useTesseraStrings';
import { Span } from '../../../primitives/text-elements';
import { WebFrame } from '../../../primitives/WebFrame';
import { LoadError } from '../../LoadError';
import { usePreviewStatus } from '../behavior/usePreviewStatus';
import type { LivePreviewSurfaceProps } from './LivePreviewSurface.type';

const LivePreviewSurface = (props: LivePreviewSurfaceProps) => {
  const { src, title } = props;
  const { livePreview } = useTesseraStrings();
  const { status, onLoad, onError } = usePreviewStatus(src);

  if (status === 'error') return <LoadError message={livePreview.errorMessage} className="live-preview__error" />;
  return (
    <>
      <Box className="live-preview__page">
        <WebFrame src={src} title={title} onLoad={onLoad} onError={onError} />
      </Box>
      {status === 'loading' && (
        <Box className="live-preview__loading">
          <Spinner label={livePreview.loading} />
          <Span aria-hidden>{livePreview.loading}</Span>
        </Box>
      )}
    </>
  );
};

export { LivePreviewSurface };
