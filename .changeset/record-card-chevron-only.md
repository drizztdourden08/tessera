---
"@drizztdourden08/tessera": minor
---

RecordCard and RecordHeader: only the chevron button toggles the card, and a click on the rest of the header row does nothing. With chevronOnIcon the icon swaps to the chevron while the pointer is over the header row or on keyboard focus only, so a click never leaves it swapped. With menuOnHover the hidden menu takes no space and showing it overlays the end of the row without shifting the content.
