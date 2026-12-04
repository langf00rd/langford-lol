'use client'

import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useEffect, useId, useRef, useState } from 'react'

// A highlighted word that, when opened, grows an extra phrase and shows a
// small note above it.
// Mouse: on hover. Keyboard: on focus. Touch: tap to toggle, tap away to close.
export function HighlightNote({
  word,
  extra,
  note
}: {
  word: string
  extra: string
  note: string
}) {
  const [open, setOpen] = useState(false)
  const pointer = useRef<string>('mouse')
  const rootRef = useRef<HTMLSpanElement>(null)
  const noteId = useId()

  useEffect(() => {
    if (!open) return
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [open])

  const isMouse = (event: React.PointerEvent) => event.pointerType === 'mouse'

  return (
    <span ref={rootRef} className="relative inline-block">
      <button
        type="button"
        onPointerDown={(event) => (pointer.current = event.pointerType)}
        onPointerEnter={(event) => isMouse(event) && setOpen(true)}
        onPointerLeave={(event) => isMouse(event) && setOpen(false)}
        onClick={() =>
          pointer.current !== 'mouse' && setOpen((value) => !value)
        }
        onFocus={(event) =>
          event.currentTarget.matches(':focus-visible') && setOpen(true)
        }
        onBlur={() => setOpen(false)}
        aria-describedby={open ? noteId : undefined}
        className="cursor-default whitespace-nowrap rounded-[0.2em] bg-ink/[0.06] px-[0.15em] text-ink transition-colors hover:bg-ink/[0.1]"
      >
        {word}
        <AnimatePresence initial={false}>
          {open && (
            <m.span
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 'auto', opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block overflow-hidden align-top"
            >
              {'\u00a0'}
              {extra}
            </m.span>
          )}
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {open && (
          <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2">
            <m.span
              id={noteId}
              role="tooltip"
              initial={{ opacity: 0, y: 6, scale: 0.96, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: 4, scale: 0.98, filter: 'blur(2px)' }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="block whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 text-base font-medium leading-normal tracking-normal text-ink shadow-[0_6px_20px_rgba(14,14,16,0.08)]"
            >
              {note}
            </m.span>
          </span>
        )}
      </AnimatePresence>
    </span>
  )
}
