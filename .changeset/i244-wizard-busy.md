---
'@drizztdourden08/tessera': minor
---

A busy wizard keeps Cancel and Back usable, and the Next or Create button spins. `onFinish` gets an `AbortSignal`, aborted when the user cancels, goes back or resets. `WizardApi` has a new `abandon` method. A `WizardDialog` can be closed while it is busy.

A `DynamicInput` number or decimal slot takes `slider: false` to leave its panel off.
