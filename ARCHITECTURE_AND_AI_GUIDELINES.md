# Architecture & AI Guidelines — Utilities Developer Tool Suite

> **Single Source of Truth**: Read and follow this document before modifying any module in the Utilities suite. Keep it updated whenever modules, architectural patterns, or design tokens evolve.

---

## 1. High-Level Architecture

Utilities is a multi-module, privacy-first **Developer & Media Tool Suite** served by a lightweight Express (`server.ts`) static & API host on port `3000`.

### Core Architectural Pattern
- **Modular Self-Contained Studios**: Each utility lives in its own top-level folder (e.g., `/Image_Forge/`, `/Audio_Forge/`, `/Voice_Actor/`, `/MD_Studio/`, `/QR_Forge/`, `/Secret_Lab/`).
- **Client-Side First**: Media and document utilities run 100% locally in the browser using Web Audio API, HTML5 Canvas, Web Speech API, and pure JavaScript/TypeScript engines — zero cloud uploads for user media.
- **Express Host (`server.ts`)**: Mounts each tool folder via `express.static` and provides optional local API endpoints (such as File Transfer and WebScope).
- **Suite Launcher (`/index.html`)**: Central searchable dashboard (`TOOLS` registry) linking to every module, organized by category (`Document Tools`, `Design & Media`, `File Management`, `Developer Intelligence & Security`, `Chrome Extensions`).

### Registered Modules
| Category | Module | Path | Primary Engine |
| :--- | :--- | :--- | :--- |
| Document Tools | MD Studio | `/MD_Studio/` | Markdown, KaTeX, Mermaid, PDF/DOCX export |
| Document Tools | PDF to Markdown | `/PDF_to_Markdown/` | PDF.js layout & table extraction |
| Document Tools | PDF Workshop | `/PDF_Workshop/` | PDF splitting, token budgeting, manifests |
| Document Tools | Persian Speech to Text | `/Persian_Text_to_Speech/` | Web Speech API & Persian typography |
| Design & Media | Image Forge | `/Image_Forge/` | Canvas filters, grid slicing, format conversion |
| Design & Media | Audio Forge | `/Audio_Forge/` | Single-track waveform trimmer, loop player & multi-track Audioboard sequence stitcher |
| Design & Media | **Video Forge** | `/Video_Forge/` | **Client-side audio extraction (WAV/MP3), trim/cut, MP4/WebM resize & convert, GIF & snapshots** |
| Design & Media | **Voice Actor** | `/Voice_Actor/` | **Pure-math DSP voice transformation & tune-safe clarity** |
| Design & Media | **Caption Studio** | `/Caption_Studio/` | **Drop-and-download English SRT generator (`gemini-3.5-transcribe`)** |
| Design & Media | **Scriptwriter** | `/Scriptwriter/` | **9:16 cartoon script studio synced to AI Studio TTS & Godot Auto Bubbles** |
| Design & Media | QR Forge | `/QR_Forge/` | Custom QR design, batch generation, scanner |
| File Management | File Forge | `/File_Forge/` | Batch renaming & asset rules |
| File Management | File Transfer | `/File_transfer/` | Local network SSE + Express file sync |
| Intelligence & Security | WebScope | `/WebScope/` | Endpoint & evidence bundle scanner |
| Intelligence & Security | Secret Lab | `/Secret_Lab/` | JWT, hashes, codecs, AES-GCM vault |
| Chrome Extensions | Extension Hub | `/Chrome_Extensions/` | Custom browser automation extensions |

---

## 2. Design System & Visual Standards

All modules adhere to the suite's **Modern Minimal Developer Workstation** aesthetic (`style.md`):

- **Theme Synchronization**: Every module reads and writes `localStorage.getItem('utils-theme')` (`light` | `dark`) and sets `data-theme` on `<html>` / `<body>` before first paint to prevent theme flash.
- **Color Palette**:
  - *Light*: Canvas `#ffffff`, Secondary `#f8f9fa`, Tertiary `#f1f3f5`, Text `#1a1a2e`, Muted `#868e96`, Hairline Border `#dee2e6`, Accent `#4c6ef5` (Hover `#3b5de7`).
  - *Dark*: Canvas `#1a1b1e`, Secondary `#25262b`, Tertiary `#2c2e33`, Text `#e4e6ea`, Muted `#9095a0`, Border `#3a3c42`, Accent `#6d8af7` (Hover `#8aa3ff`).
  - *Semantic*: Success `#2b8a3e`/`#40c057`, Warning `#e67700`/`#fab005`, Danger `#c92a2a`/`#ff6b6b` — never convey state by color alone; always pair with text labels.
- **Surface & Geometry Discipline**:
  - Flat UI with hairline `1px` borders, `5px`–`8px` border radius, zero gradients, zero glassmorphism, zero thick left accent borders (`border-l-4`).
  - Static metadata rendered as clean unboxed text with `·` separators (no pill-badge clutter).
  - Compact `48px` top toolbar with single-line controls (`whitespace-nowrap`), Home (`../`) link, Theme toggle, and primary action button.
- **Typography**:
  - UI & display headings: `Plus Jakarta Sans` (with clean sans-serif fallback).
  - Numeric readouts, DSP values, timestamps, and tables: `JetBrains Mono` with `font-variant-numeric: tabular-nums`.
- **Transitions**: Consistent `0.18s ease` transitions across hover states, buttons, and theme changes.

---

## 3. Module Architecture Standards

### Voice Actor (`/Voice_Actor/`)
- **Separation of Concerns**:
  - `dsp-engine.js`: Pure mathematical DSP library (Radix-2 FFT, RBJ Biquad IIR filter bank, STFT Wiener noise reduction, WSOLA time-stretcher, Catmull-Rom cubic resampler, STFT cepstral formant warping, physical vocal character synthesis, autocorrelation $F_0$ analysis, calibration voice synthesizer, 16/24-bit PCM WAV encoder).
  - `index.html`: Studio workstation UI, live microphone recorder, audio uploader, preset & custom-preset manager (`localStorage` + JSON export/import), interactive dual waveform with instant A/B playback, and live spectral envelope visualizer.
- **Tune-Safe Guarantee**: Whenever `pitchSemitones === 0`, `pitchCents === 0`, `formantShift === 1.0`, and `tempoRate === 1.0`, Stage 2 (WSOLA / Resampling / Formant Warping) is completely bypassed so **Clear My Voice** never alters the speaker's natural tune or pitch.

### Caption Studio (`/Caption_Studio/`)
- **Hybrid Client + Server Pipeline**:
  - Client (`index.html`): Decodes video/audio files locally via Web Audio API into 16 kHz mono 16-bit WAV chunks (4-minute segments) before posting to `/api/captions/transcribe`, with a direct-upload fallback for small undecodable containers (≤ 24 MB).
  - Server (`server.ts`): Validates MIME allowlist and 25 MB per-chunk memory upload cap via `multer.memoryStorage()`, invokes `@google/genai` (`gemini-3.5-transcribe`) strictly server-side with `process.env.GEMINI_API_KEY`, and normalizes output into strict SubRip (`.srt`) format with monotonic timestamps and clean line wrapping.

### Image Forge (`/Image_Forge/`)
- **Grid Slicing**: Standalone grid-slicing path (`rows × cols`) bypassing standard transform pipelines, producing `name_rowX_colY.ext` files bundled into a ZIP export, with persistent `localStorage` settings.

### Audio Forge (`/Audio_Forge/`)
- **Dual Mode (`Single Track | Audioboard`)**: Persisted via `audioforge-settings` (`mode`, `sequencePauseSec`, `singleZoom`, `boardZoom`, `exportSpeed`, export format/rate/channels, loop/speed preferences, and zero-indexed sequential naming). Both modes share the same loaded `tracks[]` pool.
- **Focused Single-Track Trimmer & Loop Player**: Operates on one active `AudioBuffer` at a time with a lightweight horizontal track-switcher bar that preserves per-track `[trimStart, trimEnd]` selections and exports `[trimStart .. trimEnd]` directly via `OfflineAudioContext` (WAV 16/24/32-bit, MP3 via `lamejs`, OGG/WebM).
- **Audioboard Voice Sequencer**: Scrollable stack of thin waveform rows (sticky track names + synchronized `1.0×`–`12.0×` zoomed waveforms) sharing one unified cursor and Play transport (`Space` play, `S` play selection, `A` append), emerald-green waveform recoloring with `#index` bands for appended spans, a compact sequence bar for preview/reorder/delete, optional inter-clip pause (default `0s`), and combined `OfflineAudioContext` audio stitching.
- **Pitch-Preserving Export Speed**: Shared `0.50×`–`2.00×` **Export Speed (Keep Pitch)** control backed by a phase-locked multi-channel WSOLA time-stretcher (mono guide signal alignment so stereo L/R channels stay phase-coherent), bypassed completely at `1.00×`.

### Video Forge (`/Video_Forge/`)
- **100% Client-Side Video Utility**: Zero server uploads. Shares the suite's dual Light/Dark theme (`utils-theme`) and persists preferences in `videoforge-settings`.
- **Non-Destructive Filmstrip Timeline**: Generates preview thumbnails via offscreen canvas seek loop with draggable `[In .. Out]` handles and optional crimson cut-out segments (skipped live during preview playback and excluded from exports).
- **Multi-Encoder Export Pipeline**: Extracts audio (full or trimmed) as 16/24-bit WAV or MP3 (`lamejs`), converts/resizes video to **MP4** (WebCodecs `VideoEncoder`/`AudioEncoder` + `mp4-muxer` with native MP4 `MediaRecorder` fallback) or **WebM** (`MediaRecorder`), creates looping animated **GIF** (`gifenc`), and captures exact frame snapshots (PNG/JPEG/WebP).

### Scriptwriter (`/Scriptwriter/`)
- **100% Client-Side Draft & Export Studio**: Persists all drafts and casts in `localStorage` (`scriptwriter-store-v1`) with JSON import/export and a blank-draft first load.
- **Single-Source Dual Export Engine**: One ordered item array (`dialogue`, `pause`, `note`) drives both **AI Studio TTS (Grouped by Character)** (merged uninterrupted turns, `<long pause>` separators, automatic pause beat before punchlines, zero speaker labels/notes inside copy boxes) and **Godot Auto Bubbles** (strict `Speaker: <eyeTag> text`, auto 4–8 word chunking, verified 26-tag list preserving exact `suspitious` spelling, optional `#` comments toggle).

---

## 4. Coding & Verification Standards

1. **No Unwired Controls**: Every button, slider, toggle, and modal must have a real working handler.
2. **Iframe Compatibility**: Never rely on `window.alert`, `window.confirm`, or `window.prompt`; use inline UI banners, toasts, or studio modals instead.
3. **Persistence**: Store user preferences and custom presets in namespaced `localStorage` keys (e.g., `voiceactor-custom-presets`, `voiceactor-settings`, `imageforge-settings`, `audioforge-settings`).
4. **Verification**: Run build/compilation checks (`compile_applet`) after changes and verify static route mounting in `server.ts` and launcher registration in `/index.html`.
