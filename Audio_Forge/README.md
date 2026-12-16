# Audio Forge

A focused, 100% client-side waveform audio trimmer, loop player, and format exporter. Designed for working on one active track at a time with instant switching between loaded tracks.

## Features

- **Single-Track Focus & Fast Switching**: Edit one track at a time with a clean top track-switcher bar to jump between loaded audio files in a single click while preserving each track's selected region.
- **Fast Region Selection & Waveform Trimming**: Drag across the waveform to select a region, drag the start/end handles to fine-tune boundaries, set `[In]` / `[Out]` markers at the playhead (`I` / `O`), zoom up to `8x`, or crop/cut with full undo (`Ctrl+Z`).
- **Seamless Loop Playback**: Continuous loop playback for either the selected region or the full track, live-updating loop boundaries as you adjust handles, plus `0.5x`–`1.5x` playback speed presets.
- **Direct Region Export**: Export just the selected `[Start .. End]` region in one click (no destructive trim required) or export the full track as WAV (16/24/32-bit), MP3 (`lamejs`), OGG, or WebM.
- **Zero-Indexed Sequential Naming**: Optional persisted setting (`Number trim exports starting at (0)`) that names exports `audio (0)`, `audio (1)`, `audio (2)`, etc., with a one-click reset to `(0)`.
- **Remembered Settings**: Export format, sample rate, channels, MP3 bitrate, loop preferences, playback speed, monitor volume, sequential naming toggle/counter, and theme are saved automatically in `localStorage`.
