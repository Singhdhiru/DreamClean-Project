import { useEffect, useState } from "react";

import { getStoredTheme, getSystemTheme, setStoredTheme } from "../utils";

const useTheme = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = getStoredTheme();
    const systemTheme = getSystemTheme();

    const shouldUseDark =
      savedTheme === "dark" || (!savedTheme && systemTheme === "dark");

    setIsDarkMode(shouldUseDark);

    if (shouldUseDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = isDarkMode ? "light" : "dark";
    setIsDarkMode(!isDarkMode);
    setStoredTheme(newTheme);

    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return { isDarkMode, toggleTheme };
};

export default useTheme;
