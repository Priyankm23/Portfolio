"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "motion/react";

interface SoundContextValue {
  enabled: boolean;
  toggleSound: () => void;
  playClick: () => void;
  playToggle: (on?: boolean) => void;
}

const STORAGE_KEY = "portfolio-sound-v1";

const SoundContext = createContext<SoundContextValue>({
  enabled: true,
  toggleSound: () => {},
  playClick: () => {},
  playToggle: () => {},
});

export function useSound() {
  return useContext(SoundContext);
}

export function triggerHaptic(durationMs = 20) {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof navigator.vibrate === "function") {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Ignore unsupported vibration calls
  }
}

/** Synthesize crisp, zero-latency tactile switch micro-sounds via Web Audio API. */
export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseBufferRef = useRef<AudioBuffer | null>(null);

  const ensureContext = useCallback((): AudioContext | null => {
    if (typeof window === "undefined") return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx({ latencyHint: "interactive" });
    }
    if (!noiseBufferRef.current) {
      const sampleRate = ctxRef.current.sampleRate;
      const length = Math.floor(sampleRate * 0.036);
      const buffer = ctxRef.current.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.25));
      }
      noiseBufferRef.current = buffer;
    }
    return ctxRef.current;
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "false") {
        setEnabled(false);
      }
    } catch {
      // Ignore storage access restrictions
    }

    // Pre-warm and unlock AudioContext on pointerdown/keydown so click playback has zero cold-start delay
    const prewarm = () => {
      const ctx = ensureContext();
      if (ctx && ctx.state === "suspended") {
        void ctx.resume().catch(() => {});
      }
    };

    window.addEventListener("pointerdown", prewarm, {
      passive: true,
      capture: true,
    });
    window.addEventListener("keydown", prewarm, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("pointerdown", prewarm, { capture: true });
      window.removeEventListener("keydown", prewarm, { capture: true });
    };
  }, [ensureContext]);

  const triggerMechanicalClick = useCallback(
    (ctx: AudioContext, now: number, filterFreq = 1750, noiseGain = 0.22) => {
      if (!noiseBufferRef.current) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBufferRef.current;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(filterFreq, now);
      filter.Q.setValueAtTime(1.8, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(noiseGain, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      src.start(now);
      src.stop(now + 0.028);
    },
    []
  );

  const scheduleTone = useCallback(
    (
      ctx: AudioContext,
      startFreq: number,
      endFreq: number,
      duration: number,
      peakGain: number,
      filterFreq: number,
      noiseGain: number
    ) => {
      try {
        const now = ctx.currentTime;
        triggerMechanicalClick(ctx, now, filterFreq, noiseGain);

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(startFreq, now);
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(peakGain, now + 0.0015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration + 0.005);
      } catch {
        // Ignore transient browser audio restrictions
      }
    },
    [triggerMechanicalClick]
  );

  const playTone = useCallback(
    (
      startFreq: number,
      endFreq: number,
      duration: number,
      peakGain: number,
      filterFreq = 1750,
      noiseGain = 0.2
    ) => {
      const ctx = ensureContext();
      if (!ctx) return;

      if (ctx.state === "running") {
        scheduleTone(
          ctx,
          startFreq,
          endFreq,
          duration,
          peakGain,
          filterFreq,
          noiseGain
        );
        return;
      }

      void ctx
        .resume()
        .then(() =>
          scheduleTone(
            ctx,
            startFreq,
            endFreq,
            duration,
            peakGain,
            filterFreq,
            noiseGain
          )
        )
        .catch(() => {});
    },
    [ensureContext, scheduleTone]
  );

  const playClick = useCallback(() => {
    triggerHaptic(18);
    if (!enabled) return;
    playTone(420, 145, 0.036, 0.18, 1700, 0.22);
  }, [enabled, playTone]);

  const playToggle = useCallback(
    (on = true) => {
      triggerHaptic(30);
      if (!enabled) return;
      if (on) {
        playTone(500, 820, 0.048, 0.19, 2100, 0.2);
      } else {
        playTone(640, 390, 0.048, 0.19, 1450, 0.2);
      }
    },
    [enabled, playTone]
  );

  const toggleSound = useCallback(() => {
    triggerHaptic(30);
    setEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore storage write errors
      }
      if (next) {
        playTone(520, 840, 0.05, 0.2, 2100, 0.22);
      }
      return next;
    });
  }, [playTone]);

  return (
    <MotionConfig reducedMotion="user">
      <SoundContext.Provider
        value={{ enabled, toggleSound, playClick, playToggle }}
      >
        {children}
      </SoundContext.Provider>
    </MotionConfig>
  );
}
