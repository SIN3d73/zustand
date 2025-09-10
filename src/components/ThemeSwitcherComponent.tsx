import { selectResolvedTheme, selectThemeMode, type ThemeMode, useThemeStore } from '../stores/useThemeStore'

export function ThemeSwitcher() {
  const mode = useThemeStore(selectThemeMode)
  const resolved = useThemeStore(selectResolvedTheme)
  const setMode = useThemeStore((s) => s.setMode)

  return (
    <div style={{display: 'flex', gap: 8, alignItems: 'center'}}>
      <span>Theme: {mode} ({resolved})</span>
      <select value={mode} onChange={(e) => setMode(e.target.value as ThemeMode)}>
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </div>
  )
}
