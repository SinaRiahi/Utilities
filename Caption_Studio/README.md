# Caption Studio — Fast Video & Audio to SRT Subtitles

A minimal, fast drop-and-download English subtitle generator for the Utilities suite. Drop any video or audio file, and Caption Studio extracts clean speech audio in your browser, transcribes English dialogue with timestamps via server-side Gemini (`gemini-3.5-transcribe`), and generates a standards-compliant SubRip (`.srt`) file.

## Features
- **Video & Audio Drop Zone**: Supports `MP4`, `MOV`, `WebM`, `MKV`, `MP3`, `WAV`, `M4A`, `OGG`, and `FLAC`.
- **Client-Side Audio Extraction & Chunking**: Decodes the audio track locally into lightweight 16 kHz mono WAV chunks (4-minute segments) so even large HD videos transcribe quickly without uploading raw video frames.
- **Strict SubRip (`.srt`) Formatting**: Deterministic server-side normalization enforces sequential numbering, `HH:MM:SS,mmm --> HH:MM:SS,mmm` timestamps, non-overlapping cues, and clean line wrapping (`Standard`, `Short`, or `Compact`).
- **Quick-Edit & Export**: Skim or fix typos directly in the monospace `.srt` editor, copy to clipboard, or download `.srt` with optional auto-download.
