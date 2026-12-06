// Two screens of the same state, one over the other, with a divider you drag (or move with the arrow keys)
// to compare them. The divider follows a spring so dragging and key presses both feel continuous.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import type { Shot } from '@/lib/media'
import { SIZES_COLUMN } from '@/lib/media'

export interface ComparePair {
  id: string
  label: string
  before: Shot | undefined
  after: Shot | undefined
  note?: string
}

interface Props {
  pairs: ComparePair[]
  beforeLabel: string
  afterLabel: string
  /** Names the slider for screen readers, e.g. "Compare the hi-fi prototype with the working app". */
  label: string
  /** Names the group of pair buttons. */
  pairsLabel?: string
}

const HANDLE = 44

export function Compare({ pairs, beforeLabel, afterLabel, label, pairsLabel = 'Screen to compare' }: Props) {
  const usable = pairs.filter((p) => p.before && p.after)
  const [pairIndex, setPairIndex] = useState(0)
  const [value, setValue] = useState(50)
  const reduce = useReducedMotion()
  const areaRef = useRef<HTMLDivElement>(null)
  const touched = useRef(false)
  const gesture = useRef<{ id: number; x: number; y: number; type: string; active: boolean } | null>(null)
  const inView = useInView(areaRef, { once: true, amount: 0.7 })

  const spring = useSpring(50, { stiffness: 420, damping: 42, mass: 0.5 })
  const ratio = useTransform(spring, (v) => v / 100)
  const pos = useMotionTemplate`calc(${HANDLE / 2}px + (100% - ${HANDLE}px) * ${ratio})`
  const beforeTagOpacity = useTransform(spring, [4, 16], [0, 1])
  const afterTagOpacity = useTransform(spring, [84, 96], [1, 0])

  useEffect(() => {
    if (reduce) spring.jump(value)
    else spring.set(value)
  }, [value, reduce, spring])

  // The first time the slider is in view, nudge the divider once so it reads as something you can move.
  useEffect(() => {
    if (!inView || reduce || touched.current) return
    const steps: [number, number][] = [
      [350, 38],
      [1050, 60],
      [1700, 50],
    ]
    const timers = steps.map(([ms, v]) => window.setTimeout(() => !touched.current && setValue(v), ms))
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [inView, reduce])

  if (usable.length === 0) return null
  const pair = usable[Math.min(pairIndex, usable.length - 1)]

  const setFromPointer = (clientX: number) => {
    const rect = areaRef.current?.getBoundingClientRect()
    if (!rect) return
    const v = ((clientX - rect.left - HANDLE / 2) / (rect.width - HANDLE)) * 100
    setValue(Math.round(Math.min(100, Math.max(0, v)) * 10) / 10)
  }

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    touched.current = true
    // A mouse or pen moves the divider straight away. A finger only does once it moves sideways,
    // so swiping up and down over the image still scrolls the page.
    const active = e.pointerType !== 'touch'
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType, active }
    if (active) {
      e.currentTarget.setPointerCapture(e.pointerId)
      setFromPointer(e.clientX)
    }
  }

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    if (!g.active) {
      const dx = Math.abs(e.clientX - g.x)
      const dy = Math.abs(e.clientY - g.y)
      if (dx > 6 && dx > dy) {
        g.active = true
        e.currentTarget.setPointerCapture(e.pointerId)
      } else return
    }
    setFromPointer(e.clientX)
  }

  // A tap moves the divider too, so touch screens don't need a drag (WCAG 2.5.7). If the finger scrolled the
  // page instead, the browser cancels the pointer and this never runs.
  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current
    if (g && g.id === e.pointerId && !g.active && g.type === 'touch') {
      if (Math.abs(e.clientX - g.x) < 10 && Math.abs(e.clientY - g.y) < 10) setFromPointer(e.clientX)
    }
    gesture.current = null
  }

  const endGesture = () => {
    gesture.current = null
  }

  const rounded = Math.round(value)

  return (
    <div className="compare-block">
      {usable.length > 1 && (
        <div className="pairs" role="group" aria-label={pairsLabel}>
          {usable.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="pair"
              aria-pressed={i === pairIndex}
              onClick={() => setPairIndex(i)}
            >
              {p.label}
            </button>
          ))}
        </div>
      )}

      <motion.div className="compare" style={{ '--pos': pos } as unknown as CSSProperties}>
        <div
          ref={areaRef}
          className="compare-area"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={endGesture}
        >
          <AnimatePresence initial={false}>
            <motion.div
              key={pair.id}
              className="compare-layer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                className="compare-before"
                src={pair.before!.src}
                srcSet={pair.before!.srcSet}
                sizes={SIZES_COLUMN}
                width={pair.before!.width}
                height={pair.before!.height}
                alt={`${beforeLabel}: ${pair.before!.alt}`}
                draggable={false}
                decoding="async"
              />
              <img
                className="compare-after"
                src={pair.after!.src}
                srcSet={pair.after!.srcSet}
                sizes={SIZES_COLUMN}
                width={pair.after!.width}
                height={pair.after!.height}
                alt={`${afterLabel}: ${pair.after!.alt}`}
                draggable={false}
                decoding="async"
              />
            </motion.div>
          </AnimatePresence>

          <motion.span className="compare-tag compare-tag-before" style={{ opacity: beforeTagOpacity }} aria-hidden="true">
            {beforeLabel}
          </motion.span>
          <motion.span className="compare-tag compare-tag-after" style={{ opacity: afterTagOpacity }} aria-hidden="true">
            {afterLabel}
          </motion.span>

          <span className="compare-divider" aria-hidden="true" />
          <input
            className="compare-range"
            type="range"
            min={0}
            max={100}
            step={1}
            value={rounded}
            aria-label={label}
            aria-valuetext={`${beforeLabel} ${rounded}%, ${afterLabel} ${100 - rounded}%`}
            onChange={(e) => {
              touched.current = true
              setValue(Number(e.target.value))
            }}
          />
          <span className="compare-handle" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 6l-5 6 5 6M15 6l5 6-5 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </motion.div>
      {pair.note && <p className="caption">{pair.note}</p>}
    </div>
  )
}
