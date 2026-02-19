import { useEffect, useState } from "react";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../../context/themeContext";
import scss from "./ThemeToggle.module.scss";

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();
  const [pressed, setPressed] = useState(false);

  const handleClick = () => {
    setPressed(true);
    toggleTheme();
  };

  useEffect(() => {
    if (!pressed) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setPressed(false), 220);
    return () => window.clearTimeout(timeoutId);
  }, [pressed]);

  return (
    <button
      type="button"
      className={`${scss.toggleButton} ${pressed ? scss.pressed : ""}`}
      onClick={handleClick}
      aria-label="Toggle theme"
      title="Toggle theme"
    >
      <span className={scss.iconWrap}>{isDark ? <FiSun size={16} /> : <FiMoon size={16} />}</span>
    </button>
  );
};

export default ThemeToggle;
