/* @layer renderer-components @kind logic */
import type { PreviewOutcome, PreviewStatus } from '../LivePreview.type';

const previewStatus = (src: string, outcome: PreviewOutcome): PreviewStatus => {
  if (src === '') return 'error';
  return outcome ?? 'loading';
};

export { previewStatus };
