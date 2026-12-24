# Caption Studio — Fast Video & Audio to SRT, VTT & TXT

A fast, English-focused subtitle studio for the Utilities suite. Drop any video or audio file to extract audio locally in your browser (splitting long files at quiet pauses), transcribe speech via server-side Gemini (`gemini-3.5-transcribe`), preview captions live over your media, polish timing and speakers, and export as `.srt`, `.vtt`, or `.txt`.

## Features
- **Video & Audio Drop Zone**: Supports `MP4`, `MOV`, `WebM`, `MKV`, `MP3`, `WAV`, `M4A`, `OGG`, and `FLAC` with optional multi-file batch queue.
- **Silence-Aware Audio Extraction**: Decodes audio locally into lightweight 16 kHz mono WAV chunks (~4 min target) and scans ±25s around each split boundary for the quietest RMS pause so words are not cut mid-sentence.
- **Custom Vocabulary & Speaker Labels**: Optional comma-separated names/jargon hints for accurate spelling and optional multi-speaker labeling (`Speaker 1:`, `Speaker 2:`, etc.) with one-click bulk speaker renaming across all cues.
- **Synced Live Preview**: Local in-browser `<video>` overlay (or slim `<audio>` caption bar) synced to playback with click-to-seek cue rows and `Space` play/pause shortcut.
- **Toggleable Cue Editor & Raw SRT**: Switch seamlessly between structured cue rows (editable timestamps, reading-speed CPS warnings, split/merge/delete) and the raw monospace SRT editor.
- **Instant Re-Wrap & Polish Tools**: Change `Line Style` (`Standard`, `Short`, `Compact`) instantly without re-transcribing, shift all timestamps in milliseconds, and run Find & Replace across every cue.
- **Flexible Export**: Copy or download `.srt` (SubRip), `.vtt` (WebVTT), or `.txt` (plain transcript, optionally grouped by speaker), with optional auto-download saved in `localStorage`.
