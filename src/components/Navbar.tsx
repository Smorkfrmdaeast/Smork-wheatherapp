import React from 'react';

interface NavbarProps {
  isLight: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isLight, onToggleTheme }) => {
  return (
    <nav className="px-5 py-4 flex justify-between items-center">
      <h1 className="font-bold text-lg md:text-2xl flex items-center gap-2 tracking-tight">
        <span>🌍</span>
        <span>SMORK WEATHER</span>
      </h1>

      <div className="flex items-center gap-2 text-sm md:text-base">
        <a
          href="#home"
          className="glass px-3.5 py-2 hover:bg-white/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
        >
          Home
        </a>
        <a
          href="#features"
          className="glass px-3.5 py-2 hover:bg-white/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
        >
          Features
        </a>
        <a
          href="#about"
          className="glass px-3.5 py-2 hover:bg-white/10 dark:hover:bg-white/15 transition-colors cursor-pointer"
        >
          About
        </a>
        <button
          onClick={onToggleTheme}
          aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
          className="glass px-3.5 py-2 hover:bg-white/10 dark:hover:bg-white/15 transition-colors cursor-pointer text-lg leading-none flex items-center justify-center"
        >
          {isLight ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  );
};
