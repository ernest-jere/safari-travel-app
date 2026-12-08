import React from 'react';
import { Compass, Sun, Moon } from 'lucide-react';

export default function Navbar({ darkMode, onToggleTheme, currency, onToggleCurrency }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-bg-canvas/90 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-brand-primary text-text-inverse flex items-center justify-center shadow-md">
            <Compass size={20} />
          </div>
          <span className="font-heading text-xl font-extrabold tracking-tight text-text-heading">
            Voya<span className="text-brand-primary">Safari</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-body">
          <a href="#attractions" className="hover:text-text-heading transition-colors">
            Safaris &amp; Tours
          </a>
          <a href="#destinations" className="hover:text-text-heading transition-colors">
            Destinations
          </a>
          <a href="#reviews" className="hover:text-text-heading transition-colors">
            Reviews
          </a>
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onToggleCurrency}
            title="Switch Currency"
            className="px-3.5 py-2 rounded-pill bg-bg-surface-card border border-border-subtle text-xs font-bold text-text-heading hover:border-brand-primary transition-colors cursor-pointer"
          >
            {currency === 'ZAR' ? '🇿🇦 ZAR' : '🇺🇸 USD'}
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle Dark or Light Mode"
            className="w-9 h-9 rounded-pill bg-bg-surface-card border border-border-subtle flex items-center justify-center text-text-heading hover:border-brand-primary transition-colors cursor-pointer"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
