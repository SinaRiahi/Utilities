# Video Forge

A small, fast, 100% client-side video studio in the Utilities suite. Drop any browser-playable video to extract sound, trim and cut sections, resize or convert between MP4 and WebM, generate animated GIFs, or capture frame snapshots—with zero server uploads.

## Features

- **Extract Audio (WAV & MP3)**: Pull the full video soundtrack or just the trimmed/cut range as 16-bit/24-bit PCM WAV or MP3 (`lamejs`, 128–320 kbps), with optional mono downmix.
- **Trim & Cut Clips**: Scrub a filmstrip thumbnail timeline with draggable `[In]` / `[Out]` handles (`I` / `O`), mark middle sections to exclude (`C`) with live preview skipping, and undo cuts with one click.
- **Convert & Resize Video (MP4 / WebM)**: Export trimmed clips as MP4 (hardware-accelerated WebCodecs H.264/AAC via `mp4-muxer`, with native recorder fallback) or WebM (`MediaRecorder`), with resolution presets (`Original`, `1080p`, `720p`, `480p`, or aspect-locked custom size), FPS, quality presets, and a mute audio option.
- **Create Animated GIF**: Convert selected clips into looping GIFs (`gifenc`) with configurable width, FPS, palette color count, live frame count estimates, and cancelable progress.
- **Frame Snapshot Capture**: Grab the exact preview frame instantly as PNG, JPEG, or WebP (`P`).
- **Remembered Preferences**: Active tab, output formats, resolution settings, FPS, audio bitrate, mute state, GIF presets, snapshot format, preview volume, and theme are persisted in `localStorage`.
