import { animate, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type Ref } from 'react'
import { game, rounds, type Login } from '../content/game'
import { CardLink } from './CardLink'
import { Wall } from './Wall'

const outlineButton = 'button border-muted hover:border-ink hover:bg-card'
// Things that take turns in the same place share one grid cell, and the hidden ones still take up
// room. That keeps the game the same height from start to finish.
const stack = 'grid *:[grid-area:1/1]'

export function Game() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [round, setRound] = useState(() => Math.floor(Math.random() * rounds.length))
  const [picked, setPicked] = useState<number | null>(null)
  const area = useRef<HTMLDivElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const message = useRef<HTMLParagraphElement>(null)

  // The button that was pressed goes away, so hand keyboard focus to the text that follows it.
  // Its scroll margin brings the next button into view too.
  function readMessage() {
    requestAnimationFrame(() => {
      message.current?.focus({ preventScroll: true })
      message.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  function pick(i: number) {
    setPicked(i)
    readMessage()
  }

  function goTo(next: 2 | 3) {
    setStep(next)
    readMessage()
  }

  function restart() {
    setStep(1)
    setPicked(null)
    setRound((round + 1) % rounds.length)
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true })
      area.current?.scrollIntoView({ block: 'nearest' })
    })
  }

  return (
    <div ref={area} className="w-full scroll-my-4">
      <h2 ref={heading} tabIndex={-1} className="text-xl leading-snug tracking-[-0.015em] outline-none">
        {game.title}
      </h2>
      <div className={`mt-2 text-muted ${stack}`}>
        <p className={step === 1 ? '' : 'invisible'}>{game.instructions}</p>
        <p className={step === 1 ? 'invisible' : ''}>{step > 1 && <Counter />}</p>
      </div>

      <div className={`mt-5 ${stack}`}>
        {rounds.map((logins, i) => {
          const active = step === 1 && i === round
          return (
            <Logins
              key={i}
              logins={logins}
              active={active}
              picked={active ? picked : null}
              onPick={pick}
              onNext={() => goTo(2)}
              messageRef={active ? message : undefined}
            />
          )
        })}

        <div className={`flex flex-col ${step === 1 ? 'invisible' : ''}`}>
          <div className="relative min-h-56 grow rounded-[6px] border bg-card">
            {step > 1 && <Wall sorted={step === 3} />}
          </div>
          <div className={`mt-4 ${stack}`}>
            <p ref={step === 2 ? message : undefined} tabIndex={-1} className={shown(step === 2)}>
              {game.problem}
            </p>
            <p ref={step === 3 ? message : undefined} tabIndex={-1} className={shown(step === 3)}>
              {game.solution}
            </p>
          </div>
          <div className={`mt-4 items-center ${stack}`}>
            <div className={shown(step === 2)}>
              <button type="button" onClick={() => goTo(3)} className={outlineButton}>
                {game.toSolution}
              </button>
            </div>
            <div className={`flex items-center justify-between gap-4 ${shown(step === 3)}`}>
              <CardLink id={game.project} className="text-link py-2.5">
                {game.link}
              </CardLink>
              <button type="button" onClick={restart} className="min-h-11 text-sm text-muted hover:text-ink">
                {game.restart}
              </button>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">{game.windowsNote}</p>
        </div>
      </div>
    </div>
  )
}

function shown(yes: boolean) {
  return yes ? 'scroll-mb-24 outline-none' : 'invisible'
}

type LoginsProps = {
  logins: Login[]
  active: boolean
  picked: number | null
  onPick: (i: number) => void
  onNext: () => void
  messageRef?: Ref<HTMLParagraphElement>
}

/** Step 1. Every round is on the page, but only the active one can be seen or used. */
function Logins({ logins, active, picked, onPick, onNext, messageRef }: LoginsProps) {
  const answered = picked !== null
  const why = logins.find((l) => l.attack)!.attack

  return (
    <div className={`flex flex-col ${active ? '' : 'invisible'}`}>
      <ul className="grid gap-3">
        {logins.map((login, i) => {
          const attack = answered && !!login.attack
          const label = attack ? 'The hacker' : picked === i ? 'Your pick' : ''
          return (
            <li key={i}>
              <button
                type="button"
                disabled={answered}
                onClick={() => onPick(i)}
                className={`relative block w-full rounded-[6px] border bg-card px-4 py-3.5 text-left leading-normal sm:px-5 ${
                  attack ? 'border-accent text-accent' : ''
                } ${answered ? 'cursor-default' : 'border-muted/50 transition-colors duration-150 hover:border-ink'}`}
              >
                <span className="block">{login.where} </span>
                <span className="flex justify-between gap-x-4">
                  {login.password}
                  {/* On the narrowest phones the label sits on the border, where there is room */}
                  {label && (
                    <span className="font-semibold max-[25rem]:absolute max-[25rem]:-top-3 max-[25rem]:right-3 max-[25rem]:isolate max-[25rem]:px-1.5 max-[25rem]:before:absolute max-[25rem]:before:inset-x-0 max-[25rem]:before:top-1/2 max-[25rem]:before:-z-10 max-[25rem]:before:h-1 max-[25rem]:before:-translate-y-1/2 max-[25rem]:before:bg-card">
                      {label}
                    </span>
                  )}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className={`mt-4 ${stack}`}>
        <p aria-hidden className="invisible">
          <span className="font-semibold">{game.wrong}</span> {why}
        </p>
        {!answered && <p className="text-sm text-muted">{game.loginsNote}</p>}
        {answered && (
          <p ref={messageRef} tabIndex={-1} className="scroll-mb-24 outline-none">
            <span className="font-semibold">{logins[picked]!.attack ? game.right : game.wrong}</span> {why}
          </p>
        )}
      </div>
      <div className={`mt-4 ${answered ? '' : 'invisible'}`}>
        <button type="button" onClick={onNext} className={outlineButton}>
          {game.toProblem}
        </button>
      </div>
      <p className={`mt-auto pt-4 text-sm text-muted ${answered ? '' : 'invisible'}`}>{game.loginsNote}</p>
    </div>
  )
}

function Counter() {
  const still = useReducedMotion()
  const [value, setValue] = useState(still ? game.windows : 0)

  useEffect(() => {
    if (still) return setValue(game.windows)
    const counting = animate(0, game.windows, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => counting.stop()
  }, [still])

  return (
    <>
      <span aria-hidden className="font-mono leading-none text-ink">
        {value.toLocaleString('en-US')}
      </span>
      <span className="sr-only">{game.windows.toLocaleString('en-US')}</span> {game.windowsLabel}
    </>
  )
}
