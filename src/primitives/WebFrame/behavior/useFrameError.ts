/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import type { Ref } from 'react';
import { mergeRefs } from '../../dom/merge-refs';

const useFrameError = (ref: Ref<HTMLIFrameElement> | undefined, onError: (() => void) | undefined) => {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null);
  useEffect(() => {
    if (!frame || !onError) return undefined;
    frame.addEventListener('error', onError);
    return () => frame.removeEventListener('error', onError);
  }, [frame, onError]);
  return useCallback((node: HTMLIFrameElement | null) => mergeRefs<HTMLIFrameElement>(ref, setFrame)(node), [ref]);
};

export { useFrameError };
