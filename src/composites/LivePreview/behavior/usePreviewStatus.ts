/* @layer renderer-components @kind hook */
import { useCallback, useState } from 'react';
import type { PreviewOutcome } from '../LivePreview.type';
import { previewStatus } from './preview-status';

const usePreviewStatus = (src: string) => {
  const [outcome, setOutcome] = useState<PreviewOutcome>(null);
  const onLoad = useCallback(() => setOutcome('ready'), []);
  const onError = useCallback(() => setOutcome('error'), []);
  return { status: previewStatus(src, outcome), onLoad, onError };
};

export { usePreviewStatus };
