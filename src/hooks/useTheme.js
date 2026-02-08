import { useState, useCallback, useEffect } from 'react';
import { themes, themeOrder } from '../data/themes';

export function useTheme() {
  const [themeKey, setThemeKey] = useState(() => {
    const saved = localStorage.getItem('terminal-cv-theme');
    return saved && themes[saved] ? saved : 'matrix';
  });

  const theme = themes[themeKey];

  useEffect(() => {
    localStorage.setItem('terminal-cv-theme', themeKey);
    document.documentElement.style.setProperty('--bg', theme.bg);
    document.documentElement.style.setProperty('--text', theme.text);
    document.documentElement.style.setProperty('--accent', theme.accent);
    document.documentElement.style.setProperty('--dim', theme.dim);
    document.documentElement.style.setProperty('--prompt', theme.prompt);
    document.documentElement.style.setProperty('--cursor', theme.cursor);
    document.documentElement.style.setProperty('--highlight', theme.highlight);
    document.documentElement.style.setProperty('--border', theme.border);
    document.documentElement.style.setProperty('--glow', theme.glow);
    document.documentElement.style.setProperty('--header-bg', theme.headerBg);
    document.documentElement.style.setProperty('--scrollbar', theme.scrollbar);
    document.documentElement.style.setProperty('--tag', theme.tag);
    document.documentElement.style.setProperty('--tag-bg', theme.tagBg);
    document.documentElement.style.setProperty('--link', theme.link);
  }, [theme, themeKey]);

  const cycleTheme = useCallback(() => {
    const idx = themeOrder.indexOf(themeKey);
    const next = themeOrder[(idx + 1) % themeOrder.length];
    setThemeKey(next);
    return themes[next].name;
  }, [themeKey]);

  return { theme, themeKey, cycleTheme, themeName: theme.name };
}
