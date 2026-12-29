import { useEffect, useRef, useState } from 'react'
import { profile } from '../content/profile'
import { sections } from '../content/sections'
import { ThemeSwitch } from './ThemeSwitch'

/** The section being read: the last one whose top has passed the upper part of the screen. */
function useCurrentSection() {
  const [current, setCurrent] = useState(sections[0]!.id)
  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35
      const passed = sections.filter(({ id }) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= line
      })
      // The last section is too short to reach the line, so it counts once the page ends.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setCurrent((atEnd ? sections.at(-1)! : (passed.at(-1) ?? sections[0]!)).id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return current
}

export function Header() {
  const current = useCurrentSection()
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const link =
    'underline-offset-[6px] transition-colors hover:text-accent aria-[current]:text-accent aria-[current]:underline'

  return (
    <header ref={header} className="sticky top-0 z-40 border-b bg-paper">
      <div className="page flex h-14 items-center justify-between">
        <a href="#home" className="mr-auto font-semibold tracking-[-0.01em]" onClick={() => setOpen(false)}>
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-7">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={current === s.id ? 'location' : undefined}
                  className={`block py-2 text-[0.95rem] ${link}`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="phone-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 px-3 font-medium md:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <ThemeSwitch className="-mr-3 md:ml-4" />
      </div>

      {/* Laid over the page, so opening it does not push the content down */}
      <nav
        id="phone-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y bg-paper py-3 md:hidden"
      >
        <ul className="page">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={current === s.id ? 'location' : undefined}
                onClick={() => setOpen(false)}
                className={`block py-3 text-lg font-medium ${link}`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
