---
'@drizztdourden08/tessera': minor
---

StudioLayout side panels no longer draw a Contents heading under their title. To upgrade, pass `contentTitle: 'Contents'` in `start` or `end` if you want it back, or any other heading. A `PanelContainer` with a null title and no action draws no heading. StudioLayout also leaves room for the fold buttons, so they no longer cover the first toolbar label or the end panel title.
