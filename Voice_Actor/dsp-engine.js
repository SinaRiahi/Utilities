/**
 * Voice Actor — Pure Mathematical Digital Signal Processing Engine
 * 100% Client-Side | Zero AI APIs | Deterministic Acoustic Mathematics
 *
 * Pipeline:
 *   Stage 1: Tune-Preserving Voice Cleanup (DC removal, HPF, STFT Wiener noise reduction, De-Mud/Clarity EQ, Dynamic De-Esser)
 *   Stage 2: Pitch & Vocal Tract Math (WSOLA time-stretching, Catmull-Rom cubic resampling, STFT Cepstral Formant Warping)
 *            — Automatically bypassed when Pitch=0, Formant=1.0, Cadence=1.0 to preserve original tune bit-faithfully
 *   Stage 3: Physical Vocal Character (Age Tremor AM/FM, Envelope-Gated Breathiness, Vocal Grit, Chest/Presence/Air EQ)
 *   Stage 4: Studio Leveler, Dry/Wet Mix, Peak Normalization & Soft Safety Limiter
 */

(function (global) {
    'use strict';

    // ── Built-In Voice Presets ───────────────────────────────────────────────

    const BUILT_IN_PRESETS = [
        {
            id: 'clear_voice',
            name: 'Clear My Voice',
            subtitle: 'Keep original tune · Noise & clarity polish',
            category: 'cleanup',
            isBuiltIn: true,
            description: 'Cleans room hiss, low rumble, and muddiness while keeping your exact natural pitch, formants, and melody 100% unchanged.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 48,
                highPassHz: 85,
                deMudClarity: 44,
                deEssAmount: 36,
                levelerAmount: 46,
                pitchSemitones: 0,
                pitchCents: 0,
                formantShift: 1.00,
                tempoRate: 1.00,
                chestGainDb: 0.5,
                presenceGainDb: 1.5,
                airGainDb: 1.2,
                breathiness: 0,
                grit: 0,
                tremorDepth: 0,
                tremorRateHz: 5.0,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'young_adult',
            name: 'Young Adult',
            subtitle: '+1.5 st · 1.06× tract',
            category: 'character',
            isBuiltIn: true,
            description: 'Crisp, balanced young-adult vocal tone with bright articulation, clean low-end, and slightly energetic cadence.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 32,
                highPassHz: 90,
                deMudClarity: 32,
                deEssAmount: 26,
                levelerAmount: 38,
                pitchSemitones: 1.5,
                pitchCents: 0,
                formantShift: 1.06,
                tempoRate: 1.04,
                chestGainDb: -1.0,
                presenceGainDb: 2.4,
                airGainDb: 2.0,
                breathiness: 8,
                grit: 0,
                tremorDepth: 0,
                tremorRateHz: 5.0,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'middle_aged_man',
            name: 'Middle-Aged Man',
            subtitle: '-3.5 st · 0.88× tract',
            category: 'character',
            isBuiltIn: true,
            description: 'Deeper baritone fundamental with lengthened vocal tract formants, resonant chest warmth, and steady grounded delivery.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 30,
                highPassHz: 65,
                deMudClarity: 22,
                deEssAmount: 24,
                levelerAmount: 42,
                pitchSemitones: -3.5,
                pitchCents: 0,
                formantShift: 0.88,
                tempoRate: 0.96,
                chestGainDb: 4.0,
                presenceGainDb: 1.2,
                airGainDb: -1.5,
                breathiness: 4,
                grit: 18,
                tremorDepth: 0,
                tremorRateHz: 4.8,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'kid',
            name: 'Kid',
            subtitle: '+8.5 st · 1.28× tract',
            category: 'character',
            isBuiltIn: true,
            description: 'High fundamental pitch paired with a noticeably shorter vocal tract, light bright timbre, and lively cadence.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 32,
                highPassHz: 145,
                deMudClarity: 28,
                deEssAmount: 24,
                levelerAmount: 38,
                pitchSemitones: 8.5,
                pitchCents: 0,
                formantShift: 1.28,
                tempoRate: 1.08,
                chestGainDb: -5.5,
                presenceGainDb: 3.0,
                airGainDb: 3.0,
                breathiness: 12,
                grit: 0,
                tremorDepth: 0,
                tremorRateHz: 5.5,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'old_man',
            name: 'Old Man',
            subtitle: '-4.5 st · 0.91× · Tremor',
            category: 'character',
            isBuiltIn: true,
            description: 'Lower weathered tone featuring subtle 5.2 Hz vocal tremor, controlled vocal-fold rasp, breathy warmth, and unhurried pacing.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 25,
                highPassHz: 75,
                deMudClarity: 15,
                deEssAmount: 30,
                levelerAmount: 45,
                pitchSemitones: -4.5,
                pitchCents: -10,
                formantShift: 0.91,
                tempoRate: 0.88,
                chestGainDb: 2.6,
                presenceGainDb: 1.5,
                airGainDb: -4.8,
                breathiness: 26,
                grit: 42,
                tremorDepth: 48,
                tremorRateHz: 5.2,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'young_woman',
            name: 'Young Woman',
            subtitle: '+6.5 st · 1.19× tract',
            category: 'character',
            isBuiltIn: true,
            description: 'Elevated pitch and feminized shorter vocal tract formants with airy upper brilliance and reduced low-chest weight.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 36,
                highPassHz: 125,
                deMudClarity: 34,
                deEssAmount: 34,
                levelerAmount: 38,
                pitchSemitones: 6.5,
                pitchCents: 0,
                formantShift: 1.19,
                tempoRate: 1.03,
                chestGainDb: -4.5,
                presenceGainDb: 2.5,
                airGainDb: 3.4,
                breathiness: 18,
                grit: 0,
                tremorDepth: 0,
                tremorRateHz: 5.0,
                dryWetMix: 100,
                normalize: true
            }
        },
        {
            id: 'woman',
            name: 'Woman',
            subtitle: '+4.5 st · 1.13× tract',
            category: 'character',
            isBuiltIn: true,
            description: 'Mature adult female fundamental pitch and balanced vocal-tract resonance with smooth warm midrange and crisp clarity.',
            params: {
                cleanupEnabled: true,
                noiseReduction: 35,
                highPassHz: 110,
                deMudClarity: 30,
                deEssAmount: 30,
                levelerAmount: 40,
                pitchSemitones: 4.5,
                pitchCents: 0,
                formantShift: 1.13,
                tempoRate: 0.99,
                chestGainDb: -2.0,
                presenceGainDb: 2.0,
                airGainDb: 2.0,
                breathiness: 10,
                grit: 0,
                tremorDepth: 0,
                tremorRateHz: 5.0,
                dryWetMix: 100,
                normalize: true
            }
        }
    ];

    const NEUTRAL_PARAMS = {
        cleanupEnabled: false,
        noiseReduction: 0,
        highPassHz: 40,
        deMudClarity: 0,
        deEssAmount: 0,
        levelerAmount: 0,
        pitchSemitones: 0,
        pitchCents: 0,
        formantShift: 1.00,
        tempoRate: 1.00,
        chestGainDb: 0,
        presenceGainDb: 0,
        airGainDb: 0,
        breathiness: 0,
        grit: 0,
        tremorDepth: 0,
        tremorRateHz: 5.0,
        dryWetMix: 100,
        normalize: false
    };

    // ── Utility Helpers ──────────────────────────────────────────────────────

    function clamp(val, min, max) {
        return val < min ? min : val > max ? max : val;
    }

    function yieldToUI() {
        return new Promise((resolve) => setTimeout(resolve, 0));
    }

    function isTunePreserved(params) {
        const pitchRatio = Math.pow(2, (params.pitchSemitones + params.pitchCents / 100) / 12);
        return (
            Math.abs(pitchRatio - 1.0) <= 0.0005 &&
            Math.abs(params.formantShift - 1.0) <= 0.004 &&
            Math.abs(params.tempoRate - 1.0) <= 0.004
        );
    }

    // ── Fast Radix-2 FFT / IFFT with Cached Tables ───────────────────────────

    const fftCache = new Map();

    function getFFTPlan(n) {
        let plan = fftCache.get(n);
        if (plan) return plan;

        const bits = Math.round(Math.log2(n));
        const bitRev = new Uint32Array(n);
        for (let i = 0; i < n; i++) {
            let x = i;
            let r = 0;
            for (let b = 0; b < bits; b++) {
                r = (r << 1) | (x & 1);
                x >>= 1;
            }
            bitRev[i] = r;
        }

        const half = n >> 1;
        const cosTable = new Float64Array(half);
        const sinTable = new Float64Array(half);
        for (let i = 0; i < half; i++) {
            const angle = (-2 * Math.PI * i) / n;
            cosTable[i] = Math.cos(angle);
            sinTable[i] = Math.sin(angle);
        }

        const hann = new Float64Array(n);
        for (let i = 0; i < n; i++) {
            hann[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / n));
        }

        plan = { n, bitRev, cosTable, sinTable, hann };
        fftCache.set(n, plan);
        return plan;
    }

    function fft(re, im, inverse) {
        const n = re.length;
        const { bitRev, cosTable, sinTable } = getFFTPlan(n);

        for (let i = 0; i < n; i++) {
            const j = bitRev[i];
            if (j > i) {
                const tr = re[i]; re[i] = re[j]; re[j] = tr;
                const ti = im[i]; im[i] = im[j]; im[j] = ti;
            }
        }

        const sign = inverse ? -1 : 1;
        for (let size = 2; size <= n; size <<= 1) {
            const halfSize = size >> 1;
            const tableStep = n / size;
            for (let i = 0; i < n; i += size) {
                for (let j = 0, k = 0; j < halfSize; j++, k += tableStep) {
                    const wr = cosTable[k];
                    const wi = sign * sinTable[k];
                    const idx1 = i + j;
                    const idx2 = idx1 + halfSize;
                    const tr = wr * re[idx2] - wi * im[idx2];
                    const ti = wr * im[idx2] + wi * re[idx2];
                    re[idx2] = re[idx1] - tr;
                    im[idx2] = im[idx1] - ti;
                    re[idx1] += tr;
                    im[idx1] += ti;
                }
            }
        }

        if (inverse) {
            const invN = 1 / n;
            for (let i = 0; i < n; i++) {
                re[i] *= invN;
                im[i] *= invN;
            }
        }
    }

    // ── Biquad IIR Filter Bank (RBJ Audio EQ Cookbook) ───────────────────────

    function createBiquad(type, sampleRate, freq, Q, gainDb) {
        const f0 = clamp(freq, 20, sampleRate * 0.45);
        const w0 = (2 * Math.PI * f0) / sampleRate;
        const cosW0 = Math.cos(w0);
        const sinW0 = Math.sin(w0);
        const alpha = sinW0 / (2 * Math.max(0.1, Q));
        const A = Math.pow(10, (gainDb || 0) / 40);

        let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = 0, a2 = 0;

        if (type === 'highpass') {
            b0 = (1 + cosW0) / 2;
            b1 = -(1 + cosW0);
            b2 = (1 + cosW0) / 2;
            a0 = 1 + alpha;
            a1 = -2 * cosW0;
            a2 = 1 - alpha;
        } else if (type === 'lowpass') {
            b0 = (1 - cosW0) / 2;
            b1 = 1 - cosW0;
            b2 = (1 - cosW0) / 2;
            a0 = 1 + alpha;
            a1 = -2 * cosW0;
            a2 = 1 - alpha;
        } else if (type === 'bandpass') {
            b0 = alpha;
            b1 = 0;
            b2 = -alpha;
            a0 = 1 + alpha;
            a1 = -2 * cosW0;
            a2 = 1 - alpha;
        } else if (type === 'peaking') {
            b0 = 1 + alpha * A;
            b1 = -2 * cosW0;
            b2 = 1 - alpha * A;
            a0 = 1 + alpha / A;
            a1 = -2 * cosW0;
            a2 = 1 - alpha / A;
        } else if (type === 'lowshelf') {
            const sqA = Math.sqrt(A);
            const twoSqAAlpha = 2 * sqA * alpha;
            b0 = A * ((A + 1) - (A - 1) * cosW0 + twoSqAAlpha);
            b1 = 2 * A * ((A - 1) - (A + 1) * cosW0);
            b2 = A * ((A + 1) - (A - 1) * cosW0 - twoSqAAlpha);
            a0 = (A + 1) + (A - 1) * cosW0 + twoSqAAlpha;
            a1 = -2 * ((A - 1) + (A + 1) * cosW0);
            a2 = (A + 1) + (A - 1) * cosW0 - twoSqAAlpha;
        } else if (type === 'highshelf') {
            const sqA = Math.sqrt(A);
            const twoSqAAlpha = 2 * sqA * alpha;
            b0 = A * ((A + 1) + (A - 1) * cosW0 + twoSqAAlpha);
            b1 = -2 * A * ((A - 1) + (A + 1) * cosW0);
            b2 = A * ((A + 1) + (A - 1) * cosW0 - twoSqAAlpha);
            a0 = (A + 1) - (A - 1) * cosW0 + twoSqAAlpha;
            a1 = 2 * ((A - 1) - (A + 1) * cosW0);
            a2 = (A + 1) - (A - 1) * cosW0 - twoSqAAlpha;
        }

        return {
            b0: b0 / a0,
            b1: b1 / a0,
            b2: b2 / a0,
            a1: a1 / a0,
            a2: a2 / a0
        };
    }

    function applyBiquadInPlace(buf, coeffs) {
        const { b0, b1, b2, a1, a2 } = coeffs;
        let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
        for (let i = 0; i < buf.length; i++) {
            const x0 = buf[i];
            const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
            x2 = x1; x1 = x0;
            y2 = y1; y1 = y0;
            buf[i] = y0;
        }
    }

    function applyBiquadCopy(buf, coeffs) {
        const out = new Float32Array(buf.length);
        const { b0, b1, b2, a1, a2 } = coeffs;
        let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
        for (let i = 0; i < buf.length; i++) {
            const x0 = buf[i];
            const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
            x2 = x1; x1 = x0;
            y2 = y1; y1 = y0;
            out[i] = y0;
        }
        return out;
    }

    // ── Stage 1: Tune-Preserving Voice Cleanup ───────────────────────────────

    function removeDCOffset(buf) {
        let sum = 0;
        for (let i = 0; i < buf.length; i++) sum += buf[i];
        const mean = sum / Math.max(1, buf.length);
        for (let i = 0; i < buf.length; i++) buf[i] -= mean;
    }

    async function applySpectralNoiseReduction(input, sampleRate, amountPct, onProgress) {
        if (amountPct <= 0) return input;

        const N = 1024;
        const hop = 256;
        const half = N >> 1;
        const { hann } = getFFTPlan(N);
        const len = input.length;
        const numFrames = Math.max(1, Math.ceil((len - N) / hop) + 1);

        const re = new Float64Array(N);
        const im = new Float64Array(N);

        // Pass 1: Estimate stationary noise floor from quietest 15% of frames
        const frameEnergies = [];
        const frameMagSq = [];
        const sampleStride = Math.max(1, Math.floor(numFrames / 160));

        for (let f = 0; f < numFrames; f += sampleStride) {
            const start = f * hop;
            let energy = 0;
            for (let i = 0; i < N; i++) {
                const s = start + i < len ? input[start + i] : 0;
                const ws = s * hann[i];
                re[i] = ws;
                im[i] = 0;
                energy += ws * ws;
            }
            fft(re, im, false);
            const magSq = new Float64Array(half + 1);
            for (let k = 0; k <= half; k++) {
                magSq[k] = re[k] * re[k] + im[k] * im[k];
            }
            frameEnergies.push({ idx: frameMagSq.length, energy });
            frameMagSq.push(magSq);
        }

        frameEnergies.sort((a, b) => a.energy - b.energy);
        const noiseCount = clamp(Math.ceil(frameEnergies.length * 0.15), 2, Math.min(24, frameEnergies.length));
        const noiseFloor = new Float64Array(half + 1);
        for (let i = 0; i < noiseCount; i++) {
            const spec = frameMagSq[frameEnergies[i].idx];
            for (let k = 0; k <= half; k++) {
                noiseFloor[k] += spec[k];
            }
        }
        for (let k = 0; k <= half; k++) {
            noiseFloor[k] /= noiseCount;
        }

        // Pass 2: Smooth Wiener gain attenuation preserving original phase & tune
        const out = new Float32Array(len);
        const norm = new Float32Array(len);
        const prevGain = new Float64Array(half + 1).fill(1.0);

        const amt = clamp(amountPct / 100, 0, 1);
        const overSub = 0.65 + amt * 1.45;
        const floorGain = clamp(1.0 - amt * 0.84, 0.10, 1.0);

        for (let f = 0; f < numFrames; f++) {
            const start = f * hop;
            for (let i = 0; i < N; i++) {
                const s = start + i < len ? input[start + i] : 0;
                re[i] = s * hann[i];
                im[i] = 0;
            }

            fft(re, im, false);

            for (let k = 0; k <= half; k++) {
                const magSq = re[k] * re[k] + im[k] * im[k];
                const rawGain = clamp(1.0 - (overSub * noiseFloor[k]) / (magSq + 1e-12), floorGain, 1.0);
                // Smooth over time to eliminate metallic musical-noise artifacts
                const g = 0.58 * prevGain[k] + 0.42 * rawGain;
                prevGain[k] = g;
                re[k] *= g;
                im[k] *= g;
                if (k > 0 && k < half) {
                    re[N - k] *= g;
                    im[N - k] *= g;
                }
            }

            fft(re, im, true);

            for (let i = 0; i < N; i++) {
                const pos = start + i;
                if (pos < len) {
                    const w = hann[i];
                    out[pos] += re[i] * w;
                    norm[pos] += w * w;
                }
            }

            if (f % 80 === 0) {
                if (onProgress) onProgress(f / numFrames);
                await yieldToUI();
            }
        }

        for (let i = 0; i < len; i++) {
            if (norm[i] > 1e-6) out[i] /= norm[i];
        }
        return out;
    }

    function applyDynamicDeEsser(buf, sampleRate, amountPct) {
        if (amountPct <= 0) return;
        const amt = clamp(amountPct / 100, 0, 1);
        const sibBand = applyBiquadCopy(buf, createBiquad('bandpass', sampleRate, 6500, 1.5, 0));

        const atk = Math.exp(-1 / (sampleRate * 0.002));
        const rel = Math.exp(-1 / (sampleRate * 0.040));
        let sibEnv = 0;
        let fullEnv = 0;

        for (let i = 0; i < buf.length; i++) {
            const absSib = Math.abs(sibBand[i]);
            const absFull = Math.abs(buf[i]);
            sibEnv = absSib > sibEnv ? atk * sibEnv + (1 - atk) * absSib : rel * sibEnv + (1 - rel) * absSib;
            fullEnv = absFull > fullEnv ? atk * fullEnv + (1 - atk) * absFull : rel * fullEnv + (1 - rel) * absFull;

            // Detect sibilant dominance relative to broadband vocal energy
            const ratio = sibEnv / (fullEnv + 0.015);
            const excess = Math.max(0, ratio - 0.16);
            const reduction = clamp(excess * 2.4 * amt, 0, 0.72);
            buf[i] -= sibBand[i] * reduction;
        }
    }

    // ── Stage 2: Pitch & Vocal Tract Math (WSOLA + Cubic + Cepstral Formant) ─

    async function wsolaTimeStretch(input, sampleRate, stretchFactor, onProgress) {
        if (Math.abs(stretchFactor - 1.0) <= 0.002) {
            return new Float32Array(input);
        }

        const inLen = input.length;
        const outLen = Math.max(1, Math.round(inLen * stretchFactor));
        const out = new Float32Array(outLen);
        const norm = new Float32Array(outLen);

        let winLen = Math.round(0.028 * sampleRate);
        if (winLen % 2 !== 0) winLen++;
        winLen = clamp(winLen, 256, 2048);
        const synHop = winLen >> 1;
        const delta = Math.round(0.010 * sampleRate);

        const win = new Float32Array(winLen);
        for (let i = 0; i < winLen; i++) {
            win[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (winLen - 1)));
        }

        // Write first frame directly
        const firstCopy = Math.min(winLen, inLen, outLen);
        for (let i = 0; i < firstCopy; i++) {
            out[i] += input[i] * win[i];
            norm[i] += win[i];
        }

        let prevBestIn = 0;
        const totalFrames = Math.ceil(outLen / synHop);

        for (let frame = 1; frame < totalFrames; frame++) {
            const outPos = frame * synHop;
            if (outPos >= outLen) break;

            const targetIn = Math.round(outPos / stretchFactor);
            const naturalIn = prevBestIn + synHop;

            const minD = Math.max(-delta, -targetIn);
            const maxD = Math.min(delta, inLen - winLen - targetIn);

            let bestOffset = 0;
            if (minD <= maxD && naturalIn + synHop < inLen) {
                let bestScore = -Infinity;
                const corrLen = Math.min(synHop, inLen - naturalIn);

                // Coarse search (step 3)
                for (let d = minD; d <= maxD; d += 3) {
                    const cand = targetIn + d;
                    let dot = 0, eA = 0, eB = 0;
                    for (let j = 0; j < corrLen; j += 2) {
                        const a = input[cand + j];
                        const b = input[naturalIn + j];
                        dot += a * b;
                        eA += a * a;
                        eB += b * b;
                    }
                    const score = dot / (Math.sqrt(eA * eB) + 1e-9);
                    if (score > bestScore) {
                        bestScore = score;
                        bestOffset = d;
                    }
                }

                // Fine refinement around bestOffset
                const fineStart = Math.max(minD, bestOffset - 3);
                const fineEnd = Math.min(maxD, bestOffset + 3);
                for (let d = fineStart; d <= fineEnd; d++) {
                    const cand = targetIn + d;
                    let dot = 0, eA = 0, eB = 0;
                    for (let j = 0; j < corrLen; j++) {
                        const a = input[cand + j];
                        const b = input[naturalIn + j];
                        dot += a * b;
                        eA += a * a;
                        eB += b * b;
                    }
                    const score = dot / (Math.sqrt(eA * eB) + 1e-9);
                    if (score > bestScore) {
                        bestScore = score;
                        bestOffset = d;
                    }
                }
            }

            const chosenIn = clamp(targetIn + bestOffset, 0, Math.max(0, inLen - 1));
            prevBestIn = chosenIn;

            const copyLen = Math.min(winLen, inLen - chosenIn, outLen - outPos);
            for (let i = 0; i < copyLen; i++) {
                const w = win[i];
                out[outPos + i] += input[chosenIn + i] * w;
                norm[outPos + i] += w;
            }

            if (frame % 60 === 0) {
                if (onProgress) onProgress(frame / totalFrames);
                await yieldToUI();
            }
        }

        for (let i = 0; i < outLen; i++) {
            if (norm[i] > 1e-6) out[i] /= norm[i];
        }

        return out;
    }

    function cubicResample(input, ratio) {
        if (Math.abs(ratio - 1.0) <= 0.0005) {
            return new Float32Array(input);
        }
        const inLen = input.length;
        const outLen = Math.max(1, Math.round(inLen / ratio));
        const out = new Float32Array(outLen);

        for (let i = 0; i < outLen; i++) {
            const src = i * ratio;
            const idx = Math.floor(src);
            const t = src - idx;

            const y0 = input[clamp(idx - 1, 0, inLen - 1)];
            const y1 = input[clamp(idx, 0, inLen - 1)];
            const y2 = input[clamp(idx + 1, 0, inLen - 1)];
            const y3 = input[clamp(idx + 2, 0, inLen - 1)];

            // Catmull-Rom 4-point cubic interpolation
            const a0 = -0.5 * y0 + 1.5 * y1 - 1.5 * y2 + 0.5 * y3;
            const a1 = y0 - 2.5 * y1 + 2.0 * y2 - 0.5 * y3;
            const a2 = -0.5 * y0 + 0.5 * y2;
            const a3 = y1;
            out[i] = ((a0 * t + a1) * t + a2) * t + a3;
        }
        return out;
    }

    async function cepstralFormantWarp(input, sampleRate, warpRatio, onProgress) {
        if (Math.abs(warpRatio - 1.0) <= 0.008) {
            return input;
        }

        const N = sampleRate > 30000 ? 2048 : 1024;
        const hop = N >> 2;
        const half = N >> 1;
        const { hann } = getFFTPlan(N);
        const len = input.length;
        const numFrames = Math.max(1, Math.ceil((len - N) / hop) + 1);

        // Lifter cutoff separates smooth vocal-tract formants from harmonic pitch spikes
        const qCut = clamp(Math.round(sampleRate / 850), 18, 64);
        const taper = 6;
        const lifter = new Float64Array(N);
        lifter[0] = 1.0;
        for (let q = 1; q <= half; q++) {
            let w = 0;
            if (q <= qCut - taper) {
                w = 1.0;
            } else if (q < qCut + taper) {
                w = 0.5 * (1 + Math.cos((Math.PI * (q - (qCut - taper))) / (2 * taper)));
            }
            lifter[q] = w;
            lifter[N - q] = w;
        }

        const re = new Float64Array(N);
        const im = new Float64Array(N);
        const cepRe = new Float64Array(N);
        const cepIm = new Float64Array(N);
        const gains = new Float64Array(half + 1);
        const smoothGains = new Float64Array(half + 1);

        const out = new Float32Array(len);
        const norm = new Float32Array(len);

        for (let f = 0; f < numFrames; f++) {
            const start = f * hop;
            for (let i = 0; i < N; i++) {
                const s = start + i < len ? input[start + i] : 0;
                re[i] = s * hann[i];
                im[i] = 0;
            }

            fft(re, im, false);

            // Real cepstrum: IFFT(log(|X|))
            for (let k = 0; k <= half; k++) {
                const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
                const logM = Math.log(Math.max(mag, 1e-5));
                cepRe[k] = logM;
                cepIm[k] = 0;
                if (k > 0 && k < half) {
                    cepRe[N - k] = logM;
                    cepIm[N - k] = 0;
                }
            }

            fft(cepRe, cepIm, true);

            // Low-pass lifter cepstrum to extract vocal tract envelope
            for (let q = 0; q < N; q++) {
                cepRe[q] *= lifter[q];
                cepIm[q] = 0;
            }

            fft(cepRe, cepIm, false); // cepRe[0..half] now holds smooth log spectral envelope E[k]

            // Warp envelope: E_target[k] = E[k / warpRatio]
            const highGuardStart = Math.floor(half * 0.82);
            for (let k = 0; k <= half; k++) {
                const srcK = k / warpRatio;
                let warpedEnv;
                if (srcK <= half - 1) {
                    const k0 = Math.floor(srcK);
                    const frac = srcK - k0;
                    warpedEnv = cepRe[k0] * (1 - frac) + cepRe[k0 + 1] * frac;
                } else {
                    // Gently taper beyond Nyquist to prevent high-freq hiss boost
                    const over = (srcK - (half - 1)) / Math.max(1, half * 0.25);
                    warpedEnv = cepRe[half - 1] - over * 1.4;
                }

                let logDiff = clamp(warpedEnv - cepRe[k], -2.0, 2.0);
                // Protect extreme upper frequencies near Nyquist from noise amplification
                if (k > highGuardStart && logDiff > 0) {
                    const fade = 1 - (k - highGuardStart) / (half - highGuardStart + 1);
                    logDiff *= fade;
                }
                gains[k] = Math.exp(logDiff);
            }

            // Gentle 3-tap frequency smoothing for natural resonance transitions
            smoothGains[0] = gains[0];
            smoothGains[half] = gains[half];
            for (let k = 1; k < half; k++) {
                smoothGains[k] = 0.2 * gains[k - 1] + 0.6 * gains[k] + 0.2 * gains[k + 1];
            }

            // Apply spectral envelope transfer while preserving exact harmonic phase
            for (let k = 0; k <= half; k++) {
                const g = smoothGains[k];
                re[k] *= g;
                im[k] *= g;
                if (k > 0 && k < half) {
                    re[N - k] *= g;
                    im[N - k] *= g;
                }
            }

            fft(re, im, true);

            for (let i = 0; i < N; i++) {
                const pos = start + i;
                if (pos < len) {
                    const w = hann[i];
                    out[pos] += re[i] * w;
                    norm[pos] += w * w;
                }
            }

            if (f % 45 === 0) {
                if (onProgress) onProgress(f / numFrames);
                await yieldToUI();
            }
        }

        for (let i = 0; i < len; i++) {
            if (norm[i] > 1e-6) out[i] /= norm[i];
        }

        return out;
    }

    // ── Stage 3: Physical Vocal Character Synthesis ──────────────────────────

    function applyAgeTremor(input, sampleRate, depthPct, rateHz) {
        if (depthPct <= 0) return input;
        const depth = clamp(depthPct / 100, 0, 1);
        const len = input.length;
        const out = new Float32Array(len);

        const maxDelaySamples = 0.00032 * sampleRate * depth; // Subtle ±0.32 ms organic pitch quaver
        const amDepth = 0.16 * depth;
        const twoPi = 2 * Math.PI;
        const f1 = clamp(rateHz || 5.2, 3.0, 9.0);
        const f2 = f1 * 1.37;

        for (let i = 0; i < len; i++) {
            const t = i / sampleRate;
            const lfo = 0.72 * Math.sin(twoPi * f1 * t) + 0.28 * Math.sin(twoPi * f2 * t + 1.15);
            const delay = (lfo + 1.0) * 0.5 * maxDelaySamples;
            const readPos = i - delay;

            let sample;
            if (readPos <= 0) {
                sample = input[0];
            } else {
                const idx = Math.floor(readPos);
                const frac = readPos - idx;
                const s0 = input[idx];
                const s1 = input[Math.min(idx + 1, len - 1)];
                sample = s0 + (s1 - s0) * frac;
            }

            const am = 1.0 - amDepth * 0.5 * (1.0 - lfo);
            out[i] = sample * am;
        }
        return out;
    }

    function applyBreathiness(buf, sampleRate, breathinessPct) {
        if (breathinessPct <= 0) return;
        const amt = clamp(breathinessPct / 100, 0, 1);
        const len = buf.length;

        // Deterministic PRNG white noise so rendering is reproducible
        const noise = new Float32Array(len);
        let seed = 133791;
        for (let i = 0; i < len; i++) {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            noise[i] = (seed / 2147483648) - 1.0;
        }

        // Shape aspiration noise into natural breath formant band (1.8 kHz – 6.5 kHz)
        applyBiquadInPlace(noise, createBiquad('highpass', sampleRate, 1800, 0.7, 0));
        applyBiquadInPlace(noise, createBiquad('lowpass', sampleRate, 6800, 0.7, 0));

        // Follow speech RMS envelope so breathiness stays silent in pauses
        const atk = Math.exp(-1 / (sampleRate * 0.010));
        const rel = Math.exp(-1 / (sampleRate * 0.065));
        let env = 0;
        const mix = amt * 0.26;

        for (let i = 0; i < len; i++) {
            const absS = Math.abs(buf[i]);
            env = absS > env ? atk * env + (1 - atk) * absS : rel * env + (1 - rel) * absS;
            const gate = Math.max(0, (env - 0.010) * 1.4);
            buf[i] += noise[i] * Math.min(gate, 0.45) * mix;
        }
    }

    function applyVocalGrit(buf, sampleRate, gritPct) {
        if (gritPct <= 0) return;
        const g = clamp(gritPct / 100, 0, 1);
        const drive = 1.0 + g * 2.4;
        const invTanhDrive = 1.0 / Math.tanh(drive);
        const twoPi = 2 * Math.PI;

        for (let i = 0; i < buf.length; i++) {
            const x = buf[i];
            // Subtle asymmetric harmonic warmth + mild glottal pulse modulation
            const fry = 1.0 - g * 0.09 * Math.sin(twoPi * 48 * (i / sampleRate));
            const shaped = (Math.tanh((x + 0.04 * g * x * x) * drive) * invTanhDrive) * fry;
            buf[i] = x * (1 - g * 0.65) + shaped * (g * 0.65);
        }
    }

    // ── Stage 4: Studio Leveler, Dry/Wet & Safety Limiter ────────────────────

    function applyVocalLeveler(buf, sampleRate, levelerPct) {
        if (levelerPct <= 0) return;
        const amt = clamp(levelerPct / 100, 0, 1);

        const threshDb = -16 - amt * 12; // -16 dB down to -28 dB
        const ratio = 1.0 + amt * 2.5;   // up to 3.5:1 smooth compression
        const kneeDb = 6.0;
        const makeupGain = Math.pow(10, (amt * 4.5) / 20);

        const atk = Math.exp(-1 / (sampleRate * 0.014));
        const rel = Math.exp(-1 / (sampleRate * 0.140));
        let envSq = 0;

        for (let i = 0; i < buf.length; i++) {
            const x = buf[i];
            const xSq = x * x;
            envSq = xSq > envSq ? atk * envSq + (1 - atk) * xSq : rel * envSq + (1 - rel) * xSq;
            const rms = Math.sqrt(envSq + 1e-12);
            const inDb = 20 * Math.log10(rms);

            let gainDb = 0;
            const overDb = inDb - threshDb;
            if (overDb > kneeDb * 0.5) {
                gainDb = (1 / ratio - 1) * overDb;
            } else if (overDb > -kneeDb * 0.5) {
                const t = overDb + kneeDb * 0.5;
                gainDb = ((1 / ratio - 1) * t * t) / (2 * kneeDb);
            }

            buf[i] = x * Math.pow(10, gainDb / 20) * makeupGain;
        }
    }

    function applyNormalizeAndLimiter(buf, normalize) {
        let peak = 0;
        for (let i = 0; i < buf.length; i++) {
            const a = Math.abs(buf[i]);
            if (a > peak) peak = a;
        }

        if (normalize && peak > 1e-4) {
            // Target -1.0 dBFS (0.891), cap max boost to +16 dB (6.3x) so silence stays quiet
            const gain = Math.min(0.891 / peak, 6.3);
            for (let i = 0; i < buf.length; i++) {
                buf[i] *= gain;
            }
        }

        // Smooth soft-clip safety limiter above 0.92
        for (let i = 0; i < buf.length; i++) {
            const x = buf[i];
            const ax = Math.abs(x);
            if (ax > 0.92) {
                const sign = x < 0 ? -1 : 1;
                const excess = (ax - 0.92) / 0.08;
                buf[i] = sign * (0.92 + 0.065 * Math.tanh(excess));
            }
        }
    }

    // ── Main Full-Pipeline Processor ─────────────────────────────────────────

    async function processVoiceBuffer(audioBuffer, params, onProgress) {
        const sampleRate = audioBuffer.sampleRate;
        const numChannels = audioBuffer.numberOfChannels;

        // Downmix to clean mono for vocal processing (human voice is a single point source)
        const srcLen = audioBuffer.length;
        const mono = new Float32Array(srcLen);
        if (numChannels === 1) {
            mono.set(audioBuffer.getChannelData(0));
        } else {
            const ch0 = audioBuffer.getChannelData(0);
            const ch1 = audioBuffer.getChannelData(1);
            for (let i = 0; i < srcLen; i++) {
                mono[i] = 0.5 * (ch0[i] + ch1[i]);
            }
        }

        const report = (pct, label) => {
            if (onProgress) onProgress(Math.round(pct), label);
        };

        let work = new Float32Array(mono);
        report(5, 'Removing DC offset & sub-bass rumble…');
        await yieldToUI();

        // ── STAGE 1: TUNE-PRESERVING VOICE CLEANUP ──
        removeDCOffset(work);

        if (params.cleanupEnabled) {
            if (params.highPassHz > 40) {
                applyBiquadInPlace(work, createBiquad('highpass', sampleRate, params.highPassHz, 0.707, 0));
            }
            if (params.noiseReduction > 0) {
                report(12, 'Running spectral noise reduction…');
                work = await applySpectralNoiseReduction(work, sampleRate, params.noiseReduction, (p) => {
                    report(12 + p * 22, 'Running spectral noise reduction…');
                });
            }
            if (params.deMudClarity > 0) {
                const t = clamp(params.deMudClarity / 100, 0, 1);
                applyBiquadInPlace(work, createBiquad('peaking', sampleRate, 290, 1.1, -4.2 * t));
                applyBiquadInPlace(work, createBiquad('peaking', sampleRate, 3100, 1.0, 3.6 * t));
            }
            if (params.deEssAmount > 0) {
                applyDynamicDeEsser(work, sampleRate, params.deEssAmount);
            }
        }

        // ── STAGE 2: PITCH & VOCAL TRACT MATH (TRUE BYPASS WHEN NEUTRAL) ──
        const tuneSafe = isTunePreserved(params);
        if (!tuneSafe) {
            const totalSemitones = params.pitchSemitones + params.pitchCents / 100;
            const pitchRatio = Math.pow(2, totalSemitones / 12);
            const tempoRatio = clamp(params.tempoRate, 0.65, 1.45);
            const formantRatio = clamp(params.formantShift, 0.60, 1.50);

            const stretchFactor = pitchRatio / tempoRatio;
            if (Math.abs(stretchFactor - 1.0) > 0.002) {
                report(38, 'Calculating WSOLA time-alignment…');
                work = await wsolaTimeStretch(work, sampleRate, stretchFactor, (p) => {
                    report(38 + p * 24, 'Calculating WSOLA time-alignment…');
                });
            }

            if (Math.abs(pitchRatio - 1.0) > 0.0005) {
                report(64, 'Applying cubic pitch resampling…');
                await yieldToUI();
                work = cubicResample(work, pitchRatio);
            }

            const residualWarp = formantRatio / pitchRatio;
            if (Math.abs(residualWarp - 1.0) > 0.008) {
                report(68, 'Warping cepstral vocal-tract formants…');
                work = await cepstralFormantWarp(work, sampleRate, residualWarp, (p) => {
                    report(68 + p * 20, 'Warping cepstral vocal-tract formants…');
                });
            }
        } else {
            report(78, 'Bypassing pitch/formant math (original tune locked)…');
            await yieldToUI();
        }

        // ── STAGE 3: PHYSICAL VOCAL CHARACTER ──
        report(89, 'Synthesizing vocal character & tone…');
        await yieldToUI();

        if (params.tremorDepth > 0) {
            work = applyAgeTremor(work, sampleRate, params.tremorDepth, params.tremorRateHz);
        }
        if (params.breathiness > 0) {
            applyBreathiness(work, sampleRate, params.breathiness);
        }
        if (params.grit > 0) {
            applyVocalGrit(work, sampleRate, params.grit);
        }
        if (Math.abs(params.chestGainDb) > 0.1) {
            applyBiquadInPlace(work, createBiquad('lowshelf', sampleRate, 145, 0.707, params.chestGainDb));
        }
        if (Math.abs(params.presenceGainDb) > 0.1) {
            applyBiquadInPlace(work, createBiquad('peaking', sampleRate, 2700, 0.9, params.presenceGainDb));
        }
        if (Math.abs(params.airGainDb) > 0.1) {
            applyBiquadInPlace(work, createBiquad('highshelf', sampleRate, 7200, 0.707, params.airGainDb));
        }

        // ── STAGE 4: STUDIO LEVELER, DRY/WET & LIMITER ──
        report(95, 'Finalizing studio leveler & limiter…');
        await yieldToUI();

        if (params.cleanupEnabled && params.levelerAmount > 0) {
            applyVocalLeveler(work, sampleRate, params.levelerAmount);
        }

        // Dry/Wet blend when lengths align (tempo = 1.0)
        const wet = clamp((params.dryWetMix != null ? params.dryWetMix : 100) / 100, 0, 1);
        if (wet < 0.999 && Math.abs(work.length - mono.length) <= Math.max(64, mono.length * 0.015)) {
            const blendLen = Math.min(work.length, mono.length);
            const dry = 1.0 - wet;
            for (let i = 0; i < blendLen; i++) {
                work[i] = work[i] * wet + mono[i] * dry;
            }
        }

        applyNormalizeAndLimiter(work, params.normalize);

        // Pack into AudioBuffer
        const offlineCtx = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, Math.max(1, work.length), sampleRate);
        const resultBuffer = offlineCtx.createBuffer(1, work.length, sampleRate);
        resultBuffer.getChannelData(0).set(work);

        report(100, 'Complete');
        return resultBuffer;
    }

    // ── Acoustic Analysis (Real F0 Pitch, Peak dBFS & Spectral Envelope) ─────

    function analyzeAudioBuffer(audioBuffer) {
        const sr = audioBuffer.sampleRate;
        const data = audioBuffer.getChannelData(0);
        const len = data.length;

        // 1. Peak dBFS & RMS
        let peak = 0;
        let sumSq = 0;
        for (let i = 0; i < len; i++) {
            const a = Math.abs(data[i]);
            if (a > peak) peak = a;
            sumSq += data[i] * data[i];
        }
        const peakDb = peak > 1e-6 ? 20 * Math.log10(peak) : -96;
        const rmsDb = Math.sqrt(sumSq / Math.max(1, len)) > 1e-6 ? 20 * Math.log10(Math.sqrt(sumSq / Math.max(1, len))) : -96;

        // 2. Median Fundamental Pitch (F0 Hz) via First-Peak Normalized Autocorrelation
        const winSize = Math.min(2048, len);
        const minLag = Math.floor(sr / 520); // 520 Hz max (child/soprano)
        const maxLag = Math.min(Math.floor(sr / 65), winSize - 2); // 65 Hz min (deep bass)
        const f0Samples = [];
        const hop = Math.max(512, Math.floor(len / 32));
        const corrBuf = new Float32Array(maxLag + 1);

        for (let start = 0; start + winSize <= len; start += hop) {
            let energy = 0;
            for (let i = 0; i < winSize; i++) {
                const s = data[start + i];
                energy += s * s;
            }
            const rms = Math.sqrt(energy / winSize);
            if (rms < 0.02) continue;

            let maxCorr = 0;
            for (let lag = minLag; lag <= maxLag; lag++) {
                let dot = 0, e1 = 0, e2 = 0;
                for (let i = 0; i < winSize - lag; i += 2) {
                    const a = data[start + i];
                    const b = data[start + i + lag];
                    dot += a * b;
                    e1 += a * a;
                    e2 += b * b;
                }
                const corr = dot / (Math.sqrt(e1 * e2) + 1e-9);
                corrBuf[lag] = corr;
                if (corr > maxCorr) maxCorr = corr;
            }

            if (maxCorr > 0.52) {
                // Pick the FIRST strong local peak (>= 85% of global max) to avoid octave-down (2T/3T) errors
                const peakThreshold = maxCorr * 0.85;
                let bestLag = -1;
                for (let lag = minLag + 1; lag < maxLag; lag++) {
                    const c = corrBuf[lag];
                    if (c >= peakThreshold && c >= corrBuf[lag - 1] && c >= corrBuf[lag + 1]) {
                        bestLag = lag;
                        break;
                    }
                }
                if (bestLag > 0) {
                    f0Samples.push(sr / bestLag);
                }
            }
        }

        let medianF0 = null;
        if (f0Samples.length > 0) {
            f0Samples.sort((a, b) => a - b);
            medianF0 = f0Samples[Math.floor(f0Samples.length / 2)];
        }

        // 3. Averaged Log-Frequency Spectral Envelope (64 bands, 70 Hz – 8500 Hz)
        const N = 1024;
        const half = N >> 1;
        const { hann } = getFFTPlan(N);
        const re = new Float64Array(N);
        const im = new Float64Array(N);
        const avgSpec = new Float64Array(half + 1);
        let framesCounted = 0;
        const specHop = Math.max(N >> 1, Math.floor(len / 40));

        for (let start = 0; start + N <= len; start += specHop) {
            let e = 0;
            for (let i = 0; i < N; i++) {
                const ws = data[start + i] * hann[i];
                re[i] = ws;
                im[i] = 0;
                e += ws * ws;
            }
            if (e < 1e-5) continue;
            fft(re, im, false);
            for (let k = 0; k <= half; k++) {
                avgSpec[k] += Math.sqrt(re[k] * re[k] + im[k] * im[k]);
            }
            framesCounted++;
        }

        const numBands = 64;
        const bands = new Float32Array(numBands);
        const minFreq = 70;
        const maxFreq = Math.min(8500, sr * 0.45);
        const logMin = Math.log(minFreq);
        const logMax = Math.log(maxFreq);

        if (framesCounted > 0) {
            let maxBandVal = 1e-6;
            for (let b = 0; b < numBands; b++) {
                const fLow = Math.exp(logMin + (b / numBands) * (logMax - logMin));
                const fHigh = Math.exp(logMin + ((b + 1) / numBands) * (logMax - logMin));
                const k0 = clamp(Math.floor((fLow / sr) * N), 1, half);
                const k1 = clamp(Math.ceil((fHigh / sr) * N), k0, half);
                let sum = 0;
                for (let k = k0; k <= k1; k++) {
                    sum += avgSpec[k] / framesCounted;
                }
                const mean = sum / (k1 - k0 + 1);
                const db = 20 * Math.log10(mean + 1e-6);
                bands[b] = db;
                if (db > maxBandVal) maxBandVal = db;
            }
            // Normalize into 0..1 visual range (-55 dB to peak)
            for (let b = 0; b < numBands; b++) {
                bands[b] = clamp((bands[b] - (maxBandVal - 52)) / 52, 0, 1);
            }
        }

        return {
            duration: audioBuffer.duration,
            sampleRate: sr,
            peakDb,
            rmsDb,
            medianF0,
            spectralBands: bands
        };
    }

    // ── Built-In Mathematical Calibration Voice Phrase Generator ─────────────

    function generateCalibrationVoice(audioCtx) {
        const sr = audioCtx.sampleRate || 44100;
        const duration = 3.6;
        const len = Math.floor(sr * duration);
        const raw = new Float32Array(len);

        // Synthesize a realistic 4-syllable human vowel cadence ("Ah — Eh — Oh — Oo")
        // with natural intonation contour + mild room hiss so both Voice Cleanup and Character Presets shine
        const syllables = [
            { start: 0.25, end: 0.95, f0Start: 132, f0End: 148, formants: [[730, 85], [1120, 110], [2500, 180]] },
            { start: 1.08, end: 1.78, f0Start: 145, f0End: 136, formants: [[530, 75], [1840, 120], [2550, 175]] },
            { start: 1.92, end: 2.58, f0Start: 138, f0End: 152, formants: [[500, 80], [920, 100], [2420, 170]] },
            { start: 2.70, end: 3.32, f0Start: 144, f0End: 118, formants: [[340, 70], [870, 95], [2280, 165]] }
        ];

        // Generate gentle ambient room floor + 60 Hz hum so Clear My Voice demonstrates real cleanup
        let seed = 424242;
        for (let i = 0; i < len; i++) {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            const white = (seed / 2147483648) - 1.0;
            const hum = Math.sin(2 * Math.PI * 60 * (i / sr)) * 0.012;
            raw[i] = white * 0.016 + hum;
        }

        for (const syl of syllables) {
            const sIdx = Math.floor(syl.start * sr);
            const eIdx = Math.min(len, Math.floor(syl.end * sr));
            const sLen = eIdx - sIdx;
            const exc = new Float32Array(sLen);

            // Glottal pulse train with subtle vibrato & natural intonation
            let phase = 0;
            for (let i = 0; i < sLen; i++) {
                const u = i / sLen;
                const env = Math.sin(Math.PI * Math.pow(u, 0.85));
                const vib = 1.0 + 0.006 * Math.sin(2 * Math.PI * 5.2 * (i / sr));
                const f0 = (syl.f0Start + (syl.f0End - syl.f0Start) * u) * vib;
                phase += f0 / sr;
                if (phase >= 1.0) phase -= 1.0;
                // Rosenberg-inspired glottal waveform (rich natural harmonics)
                const glottal = phase < 0.45
                    ? 0.5 * (1 - Math.cos((Math.PI * phase) / 0.45))
                    : phase < 0.62
                        ? Math.cos((Math.PI * (phase - 0.45)) / 0.34)
                        : 0;
                exc[i] = (glottal - 0.35) * env * 0.55;
            }

            // Pass through 3 parallel vocal-tract formant resonators (F1, F2, F3)
            const formed = new Float32Array(sLen);
            const weights = [0.62, 0.36, 0.18];
            syl.formants.forEach(([freq, bw], idx) => {
                const Q = freq / bw;
                const band = applyBiquadCopy(exc, createBiquad('bandpass', sr, freq, Q, 0));
                const w = weights[idx];
                for (let i = 0; i < sLen; i++) formed[i] += band[i] * w;
            });

            for (let i = 0; i < sLen; i++) {
                raw[sIdx + i] += formed[i] * 2.2;
            }
        }

        applyNormalizeAndLimiter(raw, true);

        const buf = audioCtx.createBuffer(1, len, sr);
        buf.getChannelData(0).set(raw);
        return buf;
    }

    // ── Studio WAV Encoder (16-bit & 24-bit Uncompressed PCM) ────────────────

    function encodeWav(audioBuffer, bitDepth) {
        const bits = bitDepth === 24 ? 24 : 16;
        const bytesPerSample = bits / 8;
        const numChannels = audioBuffer.numberOfChannels;
        const sr = audioBuffer.sampleRate;
        const numFrames = audioBuffer.length;
        const dataBytes = numFrames * numChannels * bytesPerSample;
        const buffer = new ArrayBuffer(44 + dataBytes);
        const view = new DataView(buffer);

        function writeStr(offset, str) {
            for (let i = 0; i < str.length; i++) {
                view.setUint8(offset + i, str.charCodeAt(i));
            }
        }

        writeStr(0, 'RIFF');
        view.setUint32(4, 36 + dataBytes, true);
        writeStr(8, 'WAVE');
        writeStr(12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true); // PCM
        view.setUint16(22, numChannels, true);
        view.setUint32(24, sr, true);
        view.setUint32(28, sr * numChannels * bytesPerSample, true);
        view.setUint16(32, numChannels * bytesPerSample, true);
        view.setUint16(34, bits, true);
        writeStr(36, 'data');
        view.setUint32(40, dataBytes, true);

        const channels = [];
        for (let c = 0; c < numChannels; c++) {
            channels.push(audioBuffer.getChannelData(c));
        }

        let offset = 44;
        if (bits === 16) {
            for (let i = 0; i < numFrames; i++) {
                for (let c = 0; c < numChannels; c++) {
                    const s = clamp(channels[c][i], -1, 1);
                    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
                    offset += 2;
                }
            }
        } else {
            for (let i = 0; i < numFrames; i++) {
                for (let c = 0; c < numChannels; c++) {
                    const s = clamp(channels[c][i], -1, 1);
                    const intVal = Math.round(s < 0 ? s * 0x800000 : s * 0x7FFFFF);
                    view.setUint8(offset, intVal & 0xFF);
                    view.setUint8(offset + 1, (intVal >> 8) & 0xFF);
                    view.setUint8(offset + 2, (intVal >> 16) & 0xFF);
                    offset += 3;
                }
            }
        }

        return new Blob([buffer], { type: 'audio/wav' });
    }

    // ── Public Export ────────────────────────────────────────────────────────

    global.VoiceActorDSP = {
        BUILT_IN_PRESETS,
        NEUTRAL_PARAMS,
        isTunePreserved,
        processVoiceBuffer,
        analyzeAudioBuffer,
        generateCalibrationVoice,
        encodeWav
    };
})(window);
