import { useLayoutEffect, useRef, useState } from 'react'
import { game } from '../content/game'

// The size of one line, in pixels
const lineWidth = 98
const lineHeight = 9

/** A repeatable "random" number from 0 to 1. */
function random(seed: number) {
  const x = Math.sin(seed * 127.1) * 43758.5453
  return x - Math.floor(x)
}

function madeUpLine(i: number) {
  const hour = String(Math.floor(random(i + 1) * 24)).padStart(2, '0')
  const user = 1000 + Math.floor(random(i + 2000) * 9000)
  const events = String(2 + Math.floor(random(i + 4000) * 97)).padStart(2, '\u00a0')
  return `${hour}:00 U${user} ${events} events`
}

/** Decoration only: made-up activity that fills the box, then thins out once it is sorted. */
export function Wall({ sorted }: { sorted: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const [{ columns, rows }, setSize] = useState({ columns: 0, rows: 0 })

  // Draw only as many lines as fit.
  useLayoutEffect(() => {
    const measure = () => {
      const { clientWidth, clientHeight } = box.current!
      setSize({ columns: Math.floor(clientWidth / lineWidth), rows: Math.floor(clientHeight / lineHeight) })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(box.current!)
    return () => observer.disconnect()
  }, [])

  const count = columns * rows
  // Shuffle the lines: the first ones fade away, and the last few are the attacks.
  const shuffled = Array.from({ length: count }, (_, i) => i).sort((a, b) => random(a + 6000) - random(b + 6000))
  const place = new Map(shuffled.map((line, i) => [line, i]))
  const cut = Math.round(count * game.cut)

  return (
    <div
      ref={box}
      aria-hidden
      className="absolute inset-2.5 grid overflow-hidden font-mono text-[0.46875rem] whitespace-nowrap text-muted select-none"
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        lineHeight: `${lineHeight}px`,
      }}
    >
      {Array.from({ length: count }, (_, i) => {
        const fades = place.get(i)! < cut
        const attack = place.get(i)! >= count - 4
        return (
          <span
            key={i}
            className={
              sorted
                ? `transition duration-500 motion-reduce:transition-none ${fades ? 'opacity-0' : ''} ${attack ? 'text-accent' : ''}`
                : 'animate-appear motion-reduce:animate-none'
            }
            // Filling and sorting each end within 2 seconds.
            style={
              sorted
                ? { transitionDelay: attack ? '1300ms' : `${random(i) * 800}ms` }
                : { animationDelay: `${(i / count) * 1400}ms` }
            }
          >
            {madeUpLine(i)}
          </span>
        )
      })}
    </div>
  )
}
