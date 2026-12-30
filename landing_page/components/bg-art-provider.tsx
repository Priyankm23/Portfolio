"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface BgArtContextValue {
  bgVisible: boolean;
  toggleBgVisible: () => boolean;
}

const STORAGE_KEY = "portfolio-bg-art-v1";

const BgArtContext = createContext<BgArtContextValue>({
  bgVisible: true,
  toggleBgVisible: () => true,
});

export function useBgArt() {
  return useContext(BgArtContext);
}

export function BgArtProvider({ children }: { children: React.ReactNode }) {
  const [bgVisible, setBgVisible] = useState(true);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "false") {
        setBgVisible(false);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleBgVisible = useCallback(() => {
    const nextValue = !bgVisible;
    setBgVisible(nextValue);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(nextValue));
    } catch {
      // Ignore storage write errors
    }
    return nextValue;
  }, [bgVisible]);

  return (
    <BgArtContext.Provider value={{ bgVisible, toggleBgVisible }}>
      {children}
    </BgArtContext.Provider>
  );
}

export function BackgroundBustLayer() {
  const { bgVisible } = useBgArt();

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 h-[100lvh] z-0 pointer-events-none select-none overflow-hidden [transform:translateZ(0)] transition-opacity duration-300 ${
        bgVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <img
        src="/bg-bust.jpg"
        alt=""
        className="w-full h-full object-cover object-[67%_15%] sm:object-right-top transition-all duration-300"
        style={{
          opacity: "var(--bg-art-opacity)",
          filter: "var(--bg-art-filter)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--bg-art-overlay)" }}
      />
      {/* Solid theme wings cover margins outside the centered 840px rails */}
      <div className="absolute inset-0 grid grid-cols-[minmax(8px,1fr)_minmax(0,840px)_minmax(8px,1fr)] sm:grid-cols-[minmax(16px,1fr)_minmax(0,840px)_minmax(16px,1fr)]">
        <div className="bg-[var(--bg)]" />
        <div />
        <div className="bg-[var(--bg)]" />
      </div>
    </div>
  );
}
