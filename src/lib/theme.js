// Light / dark theme: a saved choice wins, otherwise the system setting.
// <html data-theme="light|dark"> drives the CSS; a "themechange" event tells the 3D scenes.
const KEY = 'jj-theme'

export const getTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

export function hasSavedTheme() {
  try {
    return !!localStorage.getItem(KEY)
  } catch {
    return false
  }
}

export function applyTheme(theme, save = true) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0d0f14' : '#f6f5f1')
  if (save) {
    try {
      localStorage.setItem(KEY, theme)
    } catch {
      /* private mode: choice just won't persist */
    }
  }
  window.dispatchEvent(new CustomEvent('themechange', { detail: theme }))
}
