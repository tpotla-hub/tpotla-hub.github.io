import { useEffect, useState } from 'react'

/** Copies `text` and says so for two seconds. `label` is what screen readers hear. */
export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(0)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(0), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(copied + 1)
    } catch {
      // The browser refused. The text is on the page, so it can still be copied by hand.
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        aria-label={label}
        className="group grid min-h-11 place-items-center text-sm"
      >
        {/* Both words share one place, so the button keeps its width */}
        <span className="grid rounded-[4px] border border-muted/50 px-2.5 py-1 text-center transition-colors duration-150 *:[grid-area:1/1] group-hover:border-ink">
          <span className={copied ? 'invisible' : ''}>Copy</span>
          <span className={copied ? '' : 'invisible'}>Copied</span>
        </span>
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Copied' : ''}
      </span>
    </>
  )
}
