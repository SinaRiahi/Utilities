# Scriptwriter — 9:16 Cartoon Script Studio

A 100% client-side scriptwriting studio for short vertical cartoons (15–45s), keeping dialogue strictly synchronized between **Google AI Studio TTS** (grouped by character) and **Godot's Auto Bubbles** plugin.

## Features
- **Local Drafts & Cast Persistence**: Auto-saves all drafts and casts in `localStorage` with `New`, `Duplicate`, `Delete`, and JSON import/export. Starts with a blank draft ready to write.
- **Cast Manager**: Define characters with `{ id, name, color, shortcutKey (1–9), voiceNote }`, quick switcher chips, `Ctrl+1..9` / `Alt+1..9` / `Tab` hotkeys, and live rename propagation across all lines and exports.
- **Fast Line & Beat Editor**: Ordered `dialogue`, `pause`, and `note` items with `Enter` smart insert, drag-and-drop, `Alt+ArrowUp` / `Alt+ArrowDown` block reordering, duplicate/delete, Undo/Redo, punchline toggles (with automatic pre-punchline pause beat), live `Find & Replace` (match case & whole word), live stats (`~2.5 words/sec + pauses`), and word-count badges (`1–8` green, `>8` amber).
- **One-Click Bubble Splitting**: `Split for Bubbles` and `Split All >8w` divide long dialogue into balanced 4–8 word chunks while keeping uninterrupted consecutive lines merged as one smooth turn for TTS.
- **Dual Tag System & Custom Settings**: Separate vocal delivery `ttsTag` presets/custom input and Godot's `eyeTag` values (seeded with the exact 26 verified defaults including `suspitious`, spaces auto-converted to `_`). Open **Tags & Mapping** to add or remove TTS expressions, add or remove Godot eye tags, and edit/expand TTS → Eye auto-mapping rules (persisted in `localStorage` and included in JSON export/import).
- **Strict Live Dual Exports**:
  - **AI Studio TTS (Grouped by Character)**: One clean copy/download card per speaking character with chronological turns, `<long pause>` separators between turns, `<ttsTag>` prefixes on turn starts/changes, zero speaker labels/notes inside copy boxes, and human-only `Turns: #1, #4` references outside.
  - **Godot Auto Bubbles Script**: One chronological plain-text script (`Speaker: <eyeTag> text`), auto-chunked to 4–8 words, zero TTS-only tags/quotes/bullets, with an optional `# comments` toggle (default ON).
- **Paste & Import**: Parses existing `Speaker: <tag> text` scripts, auto-creates cast members, separates `<eyeTag>` vs `<ttsTag>`, and loads cleanly into a new or current draft.
