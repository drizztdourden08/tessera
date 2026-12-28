/* @layer stories @kind data */
const PAGE = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><style>
body { margin: 0; width: 1920px; height: 1080px; font: 48px system-ui, sans-serif; }
.panel { position: absolute; padding: 32px 48px; border-radius: 24px; background: rebeccapurple; color: white; }
.top { top: 48px; left: 48px; }
.bottom { bottom: 48px; right: 48px; }
h1 { margin: 0; font-size: 96px; }
</style></head>
<body>
<div class="panel top"><h1>Sample overlay</h1>1920 by 1080, see-through around the panels</div>
<div class="panel bottom">Bottom right corner</div>
</body>
</html>`;

const PREVIEW_PAGE = `data:text/html;charset=utf-8,${encodeURIComponent(PAGE)}`;

export { PREVIEW_PAGE };
