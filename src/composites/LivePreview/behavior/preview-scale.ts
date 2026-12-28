/* @layer renderer-components @kind logic */
const previewScale = (boxWidth: number, pageWidth: number): number => {
  if (!(boxWidth > 0) || !(pageWidth > 0)) return 0;
  return Math.min(1, boxWidth / pageWidth);
};

export { previewScale };
