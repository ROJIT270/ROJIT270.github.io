import { useEffect, useRef } from "react";
import type { AmbientSoundMode } from "../types/portfolio";

/**
 * Pure Web Audio API ambient sound generator (muted by default).
 * Requires zero external MP3 files so it works reliably everywhere.
 */
export function useAmbientAudio(mode: AmbientSoundMode) {
  const ctxRef = useRef<AudioContext | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Tear down any running sound graph first
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }

    if (mode === "off") return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = ctxRef.current ?? new AudioCtx();
    ctxRef.current = ctx;
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(
      mode === "rain" ? 0.08 : 0.055,
      ctx.currentTime + 0.9
    );
    masterGain.connect(ctx.destination);

    if (mode === "rain") {
      // Soft filtered pink-ish noise approximating steady cozy window rain
      const bufferSize = ctx.sampleRate * 3;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.015) * 0.5;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1350;

      noise.connect(filter);
      filter.connect(masterGain);
      noise.start();

      cleanupRef.current = () => {
        try {
          noise.stop();
          noise.disconnect();
          filter.disconnect();
          masterGain.disconnect();
        } catch {
          // Ignore teardown errors
        }
      };
    } else if (mode === "lofi") {
      // Gentle warm Rhodes-like chord pad cycling slowly
      const chords = [
        [220, 261.63, 329.63, 392.0], // Am7
        [174.61, 220, 261.63, 329.63], // Fmaj7
        [196.0, 246.94, 293.66, 392.0], // G
        [164.81, 196.0, 246.94, 329.63], // Em7
      ];
      let chordIndex = 0;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 680;
      filter.connect(masterGain);

      const activeOscs = new Set<OscillatorNode>();

      const playChord = () => {
        const freqs = chords[chordIndex % chords.length];
        chordIndex += 1;
        const now = ctx.currentTime;

        freqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          const env = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime((Math.random() - 0.5) * 6, now);

          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.22, now + 0.6);
          env.gain.exponentialRampToValueAtTime(0.0001, now + 3.7);

          osc.connect(env);
          env.connect(filter);
          activeOscs.add(osc);

          osc.onended = () => {
            activeOscs.delete(osc);
            try {
              osc.disconnect();
              env.disconnect();
            } catch {
              // Ignore teardown errors
            }
          };

          osc.start(now);
          osc.stop(now + 3.8);
        });
      };

      playChord();
      const intervalId = window.setInterval(playChord, 3800);

      cleanupRef.current = () => {
        window.clearInterval(intervalId);
        activeOscs.forEach((osc) => {
          osc.onended = null;
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Already stopped
          }
        });
        activeOscs.clear();
        try {
          filter.disconnect();
          masterGain.disconnect();
        } catch {
          // Ignore teardown errors
        }
      };
    }

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
    };
  }, [mode]);
}
