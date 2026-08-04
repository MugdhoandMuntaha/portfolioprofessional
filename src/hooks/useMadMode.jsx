import { createContext, useContext, useState, useEffect } from "react";

const MadModeContext = createContext();

export function MadModeProvider({ children }) {
  const [isMadMode, setIsMadMode] = useState(() => {
    try {
      return localStorage.getItem("mad_mode") === "true";
    } catch {
      return false;
    }
  });

  const toggleMadMode = () => {
    setIsMadMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("mad_mode", String(next));
      } catch {}
      return next;
    });
  };

  const setMadMode = (val) => {
    setIsMadMode(Boolean(val));
    try {
      localStorage.setItem("mad_mode", String(Boolean(val)));
    } catch {}
  };

  return (
    <MadModeContext.Provider value={{ isMadMode, toggleMadMode, setMadMode }}>
      {children}
    </MadModeContext.Provider>
  );
}

export function useMadMode() {
  const context = useContext(MadModeContext);
  if (!context) {
    throw new Error("useMadMode must be used within a MadModeProvider");
  }
  return context;
}
