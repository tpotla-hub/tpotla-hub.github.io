import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

/** The visitor's own choice, if they have made one. Some private windows block storage. */
function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

/** The small script in index.html picks the first theme, before anything is drawn. */
export function ThemeSwitch({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme as Theme)
  const other: Theme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    const root = document.documentElement
    root.dataset.switching = ''
    root.dataset.theme = theme
    root.style.colorScheme = theme
    // Reading a style applies the new colors, so transitions can come straight back.
    const paper = getComputedStyle(root).getPropertyValue('--color-paper')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', paper)
    void document.body.offsetHeight
    delete root.dataset.switching
  }, [theme])

  // Until they choose, keep following the device.
  useEffect(() => {
    const device = window.matchMedia('(prefers-color-scheme: dark)')
    const follow = () => {
      if (!savedTheme()) setTheme(device.matches ? 'dark' : 'light')
    }
    device.addEventListener('change', follow)
    return () => device.removeEventListener('change', follow)
  }, [])

  function change() {
    setTheme(other)
    try {
      localStorage.setItem('theme', other)
    } catch {
      // It still changes, but is forgotten after this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={change}
      aria-label={`Switch to ${other} mode`}
      title={`Switch to ${other} mode`}
      className={`grid size-11 place-items-center transition-colors hover:text-accent ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {theme === 'dark' ? (
          <>
            <circle cx="10" cy="10" r="3.5" />
            <path d="M10 1.75v1.5M10 16.75v1.5M1.75 10h1.5M16.75 10h1.5M4.17 4.17l1.06 1.06M14.77 14.77l1.06 1.06M4.17 15.83l1.06-1.06M14.77 5.23l1.06-1.06" />
          </>
        ) : (
          <path d="M17 11.6A7.25 7.25 0 0 1 8.4 3a7.25 7.25 0 1 0 8.6 8.6Z" />
        )}
      </svg>
    </button>
  )
}
