import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('portfolio_theme');
    if (saved) return saved === 'dark';
    return true; // Default theme is dark
  });

  useEffect(() => {
    const themeVal = dark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', themeVal);
    localStorage.setItem('portfolio_theme', themeVal);
    localStorage.setItem('theme', themeVal);
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, toggle: () => setDark(v => !v) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
