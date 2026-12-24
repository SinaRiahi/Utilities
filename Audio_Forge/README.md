# Audio Forge

A focused, 100% client-side waveform audio editor with two streamlined workflows: **Single Track** for fast trimming, looping, and direct region export, and **Audioboard** for assembling ordered cartoon/dialogue voice sequences across multiple open audio files.

## Features

- **Single Track & Audioboard Mode Switch**: Toggle cleanly between focused single-track trimming and a multi-track scrollable Audioboard sharing the same loaded tracks and persisted settings.
- **Scrollable Thin Multi-Track Waveforms (Audioboard)**: Open multiple voice files at once into compact, scrollable rows displaying only track name + waveform, sharing a single unified cursor and Play transport (`Space`) across all tracks.
- **Synchronized Timeline Zoom (`1.0×`–`12.0×`)**: Zoom in/out on both Single Track and Audioboard timelines with `−`/`+`/`Fit` buttons, `+`/`−`/`Ctrl+0` shortcuts, or `Ctrl+Scroll` anchored on the cursor. In Audioboard mode, track names stay pinned on the left while all waveforms zoom and scroll horizontally together.
- **Visual Appended Highlighting**: Select any sentence/region on a waveform, preview it quickly with **`S`**, and click **Append (`A`)** to queue it in order — appended regions turn emerald green with sequence index tags (`0`, `1`, `2`…) so you always see what parts are already used.
- **Compact Sequence Bar & Combined Export**: Preview individual chips or the full ordered sequence, reorder clips (`‹`/`›` or drag-and-drop), remove clips (clearing their highlight), set an optional pause between clips (default `0s`), toggle **Match volume** to equalize clip loudness with gentle peak limiting, and stitch everything into one combined WAV, MP3, OGG, or WebM download.
- **Per-Track Volume Control (Audioboard)**: Click the compact speaker icon on any thin Audioboard row to open a floating volume popover (`0%`–`250%` / `−∞` to `+8 dB` with quick presets) that updates live preview playback, waveform amplitude, and final combined export.
- **Pitch-Preserving Export Speed (`0.50×`–`2.00×`)**: Cleanly speed up (or slow down) exported audio in both Single Track and Audioboard modes—and preview the final pacing in Audioboard—using a phase-locked multi-channel WSOLA time-stretcher that preserves natural voice pitch and stereo coherence.
- **Fast Region Selection & Seamless Loop Playback (Single Track)**: Drag across the waveform to select a region, adjust `[In]`/`[Out]` markers (`I`/`O`), preview the selection (`S`), loop continuously (`L`), and export regions with optional zero-indexed sequential naming (`audio (0)`, `audio (1)`…).
- **Remembered Settings**: Active mode, zoom levels, export speed, pause between clips, **Match volume** toggle, export format, sample rate, channels, MP3 bitrate, loop preferences, playback speed, monitor volume, sequential naming toggle/counter, and theme are saved automatically in `localStorage`.

