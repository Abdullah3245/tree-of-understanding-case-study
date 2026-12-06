// A full-screen image viewer. The image grows out of the thumbnail you opened (a shared-element
// transition through Motion's layoutId) and shrinks back into it when the viewer closes.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { lockScroll } from '@/lib/smooth-scroll'

export interface ViewerItem {
  src: string
  srcSet?: string
  alt: string
  caption?: string
  width: number
  height: number
  /** Shared with the thumbnail so the image can travel between the two. */
  layoutId?: string
  returnFocus?: HTMLElement | null
}

const LightboxContext = createContext<(item: ViewerItem) => void>(() => {})

export const useLightbox = () => useContext(LightboxContext)

const EASE = [0.16, 1, 0.3, 1] as const

export function LightboxProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [item, setItem] = useState<ViewerItem | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const returnRef = useRef<HTMLElement | null>(null)

  const open = useCallback((next: ViewerItem) => {
    returnRef.current = next.returnFocus ?? (document.activeElement as HTMLElement | null)
    setItem(next)
  }, [])

  const close = useCallback(() => setItem(null), [])

  useEffect(() => {
    if (!item) return
    lockScroll(true)
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setItem(null)
      } else if (e.key === 'Tab') {
        // The close button is the only control in the viewer, so focus stays on it.
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      lockScroll(false)
      returnRef.current?.focus({ preventScroll: true })
    }
  }, [item])

  const value = useMemo(() => open, [open])

  return (
    <LightboxContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {item && (
          <motion.div
            key="viewer"
            className="viewer"
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            initial={{ opacity: 1 }}
            exit={{ opacity: 1, transition: { duration: reduce ? 0 : 0.45 } }}
          >
            <motion.div
              className="viewer-backdrop"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE }}
            />
            <motion.button
              ref={closeRef}
              type="button"
              className="btn viewer-close"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              Close
            </motion.button>
            <figure className="viewer-figure">
              <motion.img
                layoutId={item.layoutId}
                src={item.src}
                srcSet={item.srcSet}
                sizes="(min-width: 1640px) 1600px, 96vw"
                width={item.width}
                height={item.height}
                alt={item.alt}
                initial={item.layoutId ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={item.layoutId ? undefined : { opacity: 0, scale: 0.96 }}
                transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
                onClick={close}
              />
              {item.caption && (
                <motion.figcaption
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0, transition: reduce ? { duration: 0 } : { delay: 0.25, duration: 0.4, ease: EASE } }}
                  exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.15 } }}
                >
                  {item.caption}
                </motion.figcaption>
              )}
            </figure>
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxContext.Provider>
  )
}
