import { createContext, useContext } from "react";

export interface SplashContextType {
  triggerSplash: (onComplete?: () => void) => void;
  isSplashActive: boolean;
}

export const SplashContext = createContext<SplashContextType>({
  triggerSplash: () => {},
  isSplashActive: false,
});

export function useSplash() {
  return useContext(SplashContext);
}
