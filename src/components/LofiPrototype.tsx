// The team's clickable lo-fi prototype, rebuilt from its original wireframes. The black arrow buttons are the same
// hotspots the original had; the step list and the Previous / Next buttons do the same job.
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { LOFI_SCREENS } from '@/content/lofi-screens'

const EASE = [0.22, 1, 0.36, 1] as const

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 28, filter: 'blur(3px)' }),
  center: { opacity: 1, x: 0, filter: 'blur(0px)' },
  exit: (dir: number) => ({ opacity: 0, x: dir * -28, filter: 'blur(3px)' }),
}

export function LofiPrototype() {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [touched, setTouched] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)
  const focusHotspot = useRef(false)
  const inView = useInView(frameRef, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const screen = LOFI_SCREENS[index]
  const first = index === 0
  const last = index === LOFI_SCREENS.length - 1

  const go = (to: number, fromHotspot = false) => {
    if (to < 0 || to >= LOFI_SCREENS.length || to === index) return
    setDir(to > index ? 1 : -1)
    setIndex(to)
    setTouched(true)
    focusHotspot.current = fromHotspot
  }

  // After following a hotspot with the keyboard, carry focus to the first hotspot of the new screen.
  useEffect(() => {
    if (!focusHotspot.current) return
    focusHotspot.current = false
    const id = window.setTimeout(() => {
      frameRef.current?.querySelector<HTMLButtonElement>(`[data-screen="${screen.id}"] .lofi-hotspot`)?.focus()
    }, 60)
    return () => window.clearTimeout(id)
  }, [screen.id])

  return (
    <div className="lofi" data-hints={inView && !touched ? 'on' : 'off'}>
      <ol className="lofi-steps" aria-label="Screens in the lo-fi prototype">
        {LOFI_SCREENS.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className="lofi-step"
              aria-current={i === index ? 'step' : undefined}
              onClick={() => go(i)}
            >
              <b>{i + 1}</b>
              {s.label}
            </button>
          </li>
        ))}
      </ol>

      <div className="lofi-frame" ref={frameRef}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={screen.id}
            className="lofi-screen"
            data-screen={screen.id}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }}
          >
            <svg
              viewBox="0 0 640 400"
              role="img"
              aria-label={`Lo-fi wireframe: ${screen.label}`}
              dangerouslySetInnerHTML={{ __html: screen.svg }}
            />
            {screen.hotspots.map((h) => (
              <button
                key={`${h.label}-${h.to}`}
                type="button"
                className="lofi-hotspot"
                style={{ left: `${h.left}%`, top: `${h.top}%`, width: `${h.width}%`, height: `${h.height}%` }}
                onClick={() =>
                  go(
                    LOFI_SCREENS.findIndex((s) => s.id === h.to),
                    true,
                  )
                }
              >
                <span className="visually-hidden">{h.label}</span>
              </button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="lofi-bar">
        <p aria-live="polite">
          Screen {index + 1} of {LOFI_SCREENS.length}: {screen.label}
        </p>
        <div className="lofi-nav">
          {/* aria-disabled rather than disabled, so focus stays on the button at the first and last screen. */}
          <button type="button" className="btn" aria-disabled={first} onClick={() => go(index - 1)}>
            Previous
          </button>
          <button type="button" className="btn btn-dark" aria-disabled={last} onClick={() => go(index + 1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
