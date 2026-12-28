import { useState, useEffect, createContext, useContext } from "react";

export const themes = [
  { id: "gleamy", label: "Gleamy Noir", color: "bg-[#ff7e21]" },
  { id: "indigo", label: "Cool Indigo", color: "bg-indigo-500" },
  { id: "emerald", label: "Emerald Mint", color: "bg-emerald-500" },
  { id: "sakura", label: "Sakura Rose", color: "bg-rose-500" },
  { id: "warm", label: "Amber Warmth", color: "bg-amber-500" },
  { id: "cyber", label: "Midnight Cyber", color: "bg-cyan-500" },
  { id: "bmw", label: "BMW M-Power", color: "bg-blue-600" },
];

const THEME_MIGRATION_KEY = "portfolio-theme-gleamy-v1";

const ThemeContext = createContext({
  theme: "gleamy",
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "gleamy";
    // One-time migration so returning visitors from the old Sakura default see Gleamy Noir
    if (!localStorage.getItem(THEME_MIGRATION_KEY)) {
      localStorage.setItem(THEME_MIGRATION_KEY, "1");
      localStorage.setItem("portfolio-theme", "gleamy");
      return "gleamy";
    }
    const stored = localStorage.getItem("portfolio-theme");
    if (!stored || !themes.some((t) => t.id === stored)) return "gleamy";
    return stored;
  });

  useEffect(() => {
    const root = document.documentElement;

    themes.forEach((t) => {
      root.classList.remove(`theme-${t.id}`);
    });

    root.classList.add(`theme-${theme}`);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    return { theme: "gleamy", setTheme: () => {} };
  }
  return context;
}
