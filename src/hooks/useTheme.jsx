import { useState, useEffect, createContext, useContext } from "react";

export const themes = [
  { id: "sakura", label: "Sakura Rose", color: "bg-rose-500" },
  { id: "bmw", label: "BMW M-Power", color: "bg-blue-600" },
  { id: "indigo", label: "Cool Indigo", color: "bg-indigo-500" },
  { id: "emerald", label: "Emerald Mint", color: "bg-emerald-500" },
  { id: "warm", label: "Amber Warmth", color: "bg-amber-500" },
  { id: "cyber", label: "Midnight Cyber", color: "bg-cyan-500" },
];

const ThemeContext = createContext({
  theme: "sakura",
  setTheme: () => {},
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "sakura";
    return localStorage.getItem("portfolio-theme") || "sakura";
  });

  useEffect(() => {
    const root = document.documentElement;

    // Remove all previous theme classes
    themes.forEach((t) => {
      root.classList.remove(`theme-${t.id}`);
    });

    // Add current theme class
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
    const [theme, setTheme] = useState(() => {
      if (typeof window === "undefined") return "sakura";
      return localStorage.getItem("portfolio-theme") || "sakura";
    });
    return { theme, setTheme };
  }
  return context;
}
