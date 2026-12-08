# Expected Keyboard

Inspired by [Unexpected Keyboard](https://github.com/Julow/Unexpected-Keyboard).

## Copy and paste

Swipe **c** toward its top left corner (two sheets) to copy, **v** toward its top left corner (a clipboard) to paste, as ctrl-c and ctrl-v. In a text field, Copy takes the selection, or the whole field with nothing selected, and Paste inserts at the cursor. A word over the key says how it went ("Copied", "Nothing to copy", "Can't paste").

The clipboard is FullStacked's where the app has one (`globalThis.fullstacked.clipboard`: on iOS the app's own, which a web view's `navigator.clipboard` can't reach), else `navigator.clipboard`. For a page without a text field (a terminal, a remote desktop):

| Option | Is |
| :--- | :--- |
| `onCopy` | Returns what Copy copies: the page's own selection |
| `onPaste` | Receives the pasted text, instead of a text field |
| `clipboard` | `readText` and `writeText` of another clipboard |

`onAction` gets `"copy"` when there was nothing to copy (or the clipboard refused it), `"paste"` when the clipboard can't be read.
