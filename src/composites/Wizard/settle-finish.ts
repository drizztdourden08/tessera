/* @layer renderer-components @kind util */
import type { CreateOutcome } from '../CreateRecordDialog/CreateRecordDialog.type';

const settleFinish = async <V,>(
  onFinish: (values: V, signal: AbortSignal) => Promise<CreateOutcome>,
  values: V,
  fallback: string,
  signal: AbortSignal,
): Promise<CreateOutcome> => {
  try {
    return await onFinish(values, signal);
  } catch (thrown: unknown) {
    const message = thrown instanceof Error && thrown.message !== '' ? thrown.message : fallback;
    return { success: false, error: message };
  }
};

export { settleFinish };
