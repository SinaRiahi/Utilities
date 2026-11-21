# Voice Actor — Mathematical Voice Transformation & Clarity Studio

A 100% client-side acoustic voice transformation and clarity studio built for the Utilities suite. Record directly in the browser or upload existing audio files, polish and clear your natural voice without altering your tune, or use pure mathematical Digital Signal Processing (DSP) to reshape your voice into distinct age and gender personas.

## Key Capabilities

### 1. Tune-Preserving Voice Cleanup
- **Clear My Voice (Keep Tune)**: Dedicated preset with true mathematical bypass of all pitch, formant, and tempo processing (`0 st`, `1.00×` vocal tract, `100%` cadence) so your exact natural melody and phrasing remain untouched.
- **Spectral Wiener Noise Reduction**: Automatically profiles stationary room hiss from quiet frames and attenuates background noise without robotic pumping.
- **Rumble Cut, De-Mud Clarity & Dynamic De-Esser**: Strips low mic hum (40–200 Hz), trims boxy midrange (~290 Hz), boosts speech intelligibility (~3.1 kHz), and smooths harsh sibilance (~6.5 kHz).

### 2. Built-In Character Voice Presets
1. **Young Adult** — Crisp, bright articulation with subtle lift and clean presence.
2. **Middle-Aged Man** — Deeper baritone fundamental, lengthened vocal tract formants, warm chest resonance.
3. **Kid** — High pitch paired with shortened vocal tract formants and lively pacing.
4. **Old Man** — Weathered lower pitch, organic 5.2 Hz vocal tremor, subtle vocal-fold grit, breathy warmth, and deliberate cadence.
5. **Young Woman** — Elevated pitch, shorter feminized vocal tract formants, airy upper shimmer.
6. **Woman** — Mature adult female pitch and balanced formant scaling with smooth midrange clarity.

### 3. Mathematical Control & Custom Presets
- **Independent Pitch & Formant Control**: WSOLA time-stretching + cubic resampling paired with STFT real-cepstrum spectral envelope warping separates fundamental pitch ($F_0$) from vocal-tract resonances.
- **Physical Vocal Character**: Chest warmth, presence, air brilliance, envelope-gated aspiration breathiness, glottal grit, and dual-oscillator age tremor.
- **Custom Presets**: Save, update, delete, and export/import `.json` preset packs persisted in `localStorage`.

### 4. Studio Workflow
- Live microphone recording with real-time VU level meter & oscilloscope.
- Drag-and-drop audio upload (`WAV`, `MP3`, `OGG`, `WebM`, `M4A`) plus a built-in **Test Voice** synthesizer.
- Interactive dual waveform with synchronized **Original ↔ Processed** A/B switching during playback.
- Live **Spectral & Formant Envelope Graph** with real autocorrelation $F_0$ pitch detection.
- Lossless **WAV (16-bit & 24-bit PCM)** export.
