/* @layer renderer-components @kind types */
interface LivePreviewProps {
  src: string;
  title: string;
  width: number;
  height: number;
  checker?: boolean;
  className?: string;
}

type PreviewStatus = 'loading' | 'ready' | 'error';

type PreviewOutcome = Exclude<PreviewStatus, 'loading'> | null;

export type { LivePreviewProps, PreviewOutcome, PreviewStatus };
