// Site color theme: follows the system until the visitor picks Light or Dark (choice in localStorage "theme").
// Loaded in <head> without defer, so the theme is set before the page draws.
;(() => {
  const key = 'theme'
  const root = document.documentElement
  const media = matchMedia('(prefers-color-scheme: dark)')
  let choice = 'system'
  try { const s = localStorage.getItem(key); if (s === 'light' || s === 'dark') choice = s } catch {}
  function apply() {
    root.dataset.theme = choice === 'system' ? (media.matches ? 'dark' : 'light') : choice
    for (const b of document.querySelectorAll('[data-theme-set]')) b.setAttribute('aria-pressed', String(b.dataset.themeSet === choice))
  }
  apply()
  media.addEventListener('change', () => { if (choice === 'system') apply() })
  document.addEventListener('DOMContentLoaded', () => {
    apply()
    for (const b of document.querySelectorAll('[data-theme-set]')) b.addEventListener('click', () => {
      choice = b.dataset.themeSet
      try { if (choice === 'system') localStorage.removeItem(key); else localStorage.setItem(key, choice) } catch {}
      apply()
    })
  })
})()
