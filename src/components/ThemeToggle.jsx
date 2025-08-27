import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

function ThemeToggle({ isDark, onToggle }) {
  return (
    <button 
      onClick={onToggle}
      className="theme-toggle"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <SunIcon className="theme-icon" />
      ) : (
        <MoonIcon className="theme-icon" />
      )}
    </button>
  );
}

export default ThemeToggle;