import React, { useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./themeContext";

const THEME_STORAGE_KEY = "site-theme";

const getInitialTheme = () => {
  if (typeof window === "undefined") {
    return "light";
  }

  const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return "light";
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;

    // Disable CSS transitions briefly to avoid animated theme switching.
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);

    const cleanupId = window.setTimeout(() => {
      root.classList.remove("theme-switching");
    }, 0);

    return () => {
      window.clearTimeout(cleanupId);
      root.classList.remove("theme-switching");
    };
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      setTheme,
      toggleTheme: () =>
        setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light")),
    }),
    [theme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
