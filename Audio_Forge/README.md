# Audio Forge

A focused, 100% client-side waveform audio editor with two streamlined workflows: **Single Track** for fast trimming, looping, and direct region export, and **Audioboard** for assembling ordered cartoon/dialogue voice sequences across multiple open audio files.

## Features

- **Single Track & Audioboard Mode Switch**: Toggle cleanly between focused single-track trimming and a multi-track scrollable Audioboard sharing the same loaded tracks and persisted settings.
- **Scrollable Thin Multi-Track Waveforms (Audioboard)**: Open multiple voice files at once into compact, scrollable rows displaying only track name + waveform, sharing a single unified cursor and Play transport (`Space`) across all tracks.
- **Visual Appended Highlighting**: Select any sentence/region on a waveform and click **Append (`A`)** to queue it in order — appended regions turn emerald green with sequence index tags (`0`, `1`, `2`…) so you always see what parts are already used.
- **Compact Sequence Bar & Combined Export**: Preview individual chips or the full ordered sequence, reorder clips (`‹`/`›` or drag-and-drop), remove clips (clearing their highlight), set an optional pause between clips (default `0s`), and stitch everything into one combined WAV, MP3, OGG, or WebM download.
- **Fast Region Selection & Seamless Loop Playback (Single Track)**: Drag across the waveform to select a region, adjust `[In]`/`[Out]` markers (`I`/`O`), zoom up to `8x`, loop continuously (`L`), and export regions with optional zero-indexed sequential naming (`audio (0)`, `audio (1)`…).
- **Remembered Settings**: Active mode, pause between clips, export format, sample rate, channels, MP3 bitrate, loop preferences, playback speed, monitor volume, sequential naming toggle/counter, and theme are saved automatically in `localStorage`.

