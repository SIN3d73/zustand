import { selectResolvedTheme, selectThemeMode, type ThemeMode, useThemeStore } from '../stores/useThemeStore'
import { useEffect } from 'react';

export function ThemeSwitcher() {
  const theme = useThemeStore(selectThemeMode)
  const resolved = useThemeStore(selectResolvedTheme)
  const setMode = useThemeStore((s) => s.setMode)

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove('light', 'dark');

    root.classList.add(resolved);
  }, [resolved]);

  return (
    <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <span>Theme: {theme} ({resolved})</span>
      <select value={theme} onChange={(e) => setMode(e.target.value as ThemeMode)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  )
}
