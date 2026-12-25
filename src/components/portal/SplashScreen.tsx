import { useEffect, useState, type ReactNode } from "react";
import { Building2 } from "lucide-react";
import { SplashContext, useSplash } from "./SplashContext";
import { cn } from "@/lib/utils";

export { useSplash };

export function SplashProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [startup, setStartup] = useState(true);

  useEffect(() => {
    // Initial entrance animation whenever the page loads or reloads
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 1000);

    const closeTimer = setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(closeTimer);
    };
  }, []);

  const triggerSplash = (onComplete?: () => void) => {
    setStartup(false);
    setVisible(true);
    setFading(false);

    setTimeout(() => {
      if (onComplete) onComplete();
      setFading(true);
      setTimeout(() => {
        setVisible(false);
      }, 500);
    }, 650);
  };

  return (
    <SplashContext.Provider value={{ triggerSplash, isSplashActive: visible }}>
      {children}

      {/* Fullscreen Landing Splash Screen */}
      <div
        className={cn(
          "fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0C0C0E] text-white transition-all duration-700 select-none",
          startup && "animate-splash-dismiss",
          fading ? "opacity-0 pointer-events-none scale-[1.04]" : "opacity-100 scale-100",
          !visible && "hidden",
        )}
        aria-hidden={!visible}
      >
        {/* Subtle radial ambient background glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(222,177,126,0.12)_0%,_rgba(12,12,14,0.95)_60%,_#0C0C0E_100%)] pointer-events-none" />

        {/* Central Logo & Circulating Ring Assembly */}
        <div className="relative flex flex-col items-center">
          {/* Circular Orbit Canvas */}
          <div className="relative flex items-center justify-center size-44 sm:size-52">
            {/* Ambient pulsing halo behind the logo */}
            <div className="absolute inset-2 rounded-full bg-[#DEB17E]/15 blur-2xl animate-halo" />

            {/* Static outer guideline orbit */}
            <div className="absolute inset-0 rounded-full border border-white/[0.08]" />

            {/* Subtle inner counter-spinning dashed track */}
            <div className="absolute inset-3 rounded-full border border-dashed border-white/[0.07] animate-orbit-reverse" />

            {/* The Circulating Ring (SVG with continuous rotating gradient stroke) */}
            <svg
              className="absolute inset-0 size-full animate-orbit-linear pointer-events-none"
              viewBox="0 0 160 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="ringGlowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#DEB17E" stopOpacity="1" />
                  <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.9" />
                  <stop offset="70%" stopColor="#DEB17E" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#DEB17E" stopOpacity="0" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Circulating luminous arc with glow */}
              <circle
                cx="80"
                cy="80"
                r="76"
                stroke="url(#ringGlowGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeDasharray="140 340"
                filter="url(#glow)"
              />

              {/* Travelling bright focal point node along the ring */}
              <circle cx="80" cy="4" r="3.5" fill="#FFFFFF" filter="url(#glow)" />
            </svg>

            {/* Central Brand Logo Container */}
            <div className="relative z-10 flex items-center justify-center size-24 sm:size-28 rounded-full bg-[#18181B] text-white shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/20 ring-4 ring-black/60 transition-transform duration-500">
              <Building2 className="size-11 sm:size-12 text-white" strokeWidth={2.4} />
            </div>
          </div>

          {/* Typography & Subtitle */}
          <div className="mt-8 text-center space-y-2">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-[0.25em] text-white uppercase font-sans">
              BuildIQ
            </h1>
            <p className="text-xs sm:text-[13px] tracking-[0.18em] text-[#A1A1AA] uppercase font-medium">
              Customer Intelligence Platform
            </p>
          </div>

          {/* Refined Loading Progress Line */}
          <div className="mt-7 w-48 sm:w-56 h-[2px] bg-white/[0.08] rounded-full relative overflow-hidden backdrop-blur-xs">
            {/* Smooth progressive loading fill bar */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#DEB17E]/40 via-[#DEB17E] to-white rounded-full animate-progress-fill shadow-[0_0_10px_rgba(222,177,126,0.7)]" />

            {/* Luminous light-beam sweep overlay */}
            <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-beam-sweep" />
          </div>
        </div>
      </div>
    </SplashContext.Provider>
  );
}
