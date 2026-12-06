// A sentence that comes into focus and then highlights the phrases that matter. Uses React Bits Pro's
// BlurHighlight when its licensed source is installed locally, and a CSS highlight sweep when it is not.
import { useEffect, useRef, useState, type ComponentType, type ReactNode, type Ref } from 'react'
import { useReducedMotion } from 'motion/react'

interface BlurHighlightHandle {
  trigger: () => void
  reset: () => void
}

interface BlurHighlightProps {
  ref?: Ref<BlurHighlightHandle>
  children: ReactNode
  highlightedBits?: string[]
  highlightColor?: string
  highlightClassName?: string
  blurAmount?: number
  inactiveOpacity?: number
  blurDelay?: number
  blurDuration?: number
  highlightDelay?: number
  highlightDuration?: number
  highlightDirection?: 'left' | 'right' | 'top' | 'bottom'
  viewportOptions?: { once?: boolean; amount?: number }
  className?: string
}

const vendor = import.meta.glob<{ default: ComponentType<BlurHighlightProps> }>('../react-bits/blur-highlight.tsx', {
  eager: true,
})
const BlurHighlight = Object.values(vendor)[0]?.default

interface Props {
  text: string
  bits: string[]
  /** Seconds to wait before starting, so this can follow the title in the hero sequence. */
  delay?: number
  /** Start on load instead of when the sentence scrolls into view (for the hero, which is always on screen). */
  immediate?: boolean
}

export function Highlight({ text, bits, delay = 0, immediate = false }: Props) {
  const reduce = useReducedMotion()
  const handle = useRef<BlurHighlightHandle>(null)

  // The vendor component waits until the sentence is well inside the viewport. On a short landscape phone the hero
  // sentence can sit too low for that, so the hero starts it on load; its own delays still apply.
  useEffect(() => {
    if (immediate) handle.current?.trigger()
  }, [immediate])

  if (BlurHighlight && !reduce) {
    return (
      <BlurHighlight
        ref={handle}
        highlightedBits={bits}
        highlightColor="rgb(82 137 173 / 0.55)"
        highlightClassName="lede-mark"
        blurAmount={7}
        inactiveOpacity={0.25}
        blurDelay={delay}
        blurDuration={0.9}
        highlightDelay={delay + 0.7}
        highlightDuration={0.85}
        highlightDirection="left"
        viewportOptions={{ once: true, amount: 0.3 }}
      >
        {text}
      </BlurHighlight>
    )
  }

  return <FallbackHighlight text={text} bits={bits} delay={delay} still={Boolean(reduce)} />
}

function FallbackHighlight({ text, bits, delay, still }: Props & { still: boolean }) {
  const [on, setOn] = useState(still)
  useEffect(() => {
    if (still) return
    const id = window.setTimeout(() => setOn(true), (delay ?? 0) * 1000 + 300)
    return () => window.clearTimeout(id)
  }, [delay, still])

  // Split the sentence around each highlighted phrase, keeping the text identical.
  const parts: { text: string; mark: boolean }[] = []
  let rest = text
  for (const bit of bits) {
    const i = rest.indexOf(bit)
    if (i < 0) continue
    if (i > 0) parts.push({ text: rest.slice(0, i), mark: false })
    parts.push({ text: bit, mark: true })
    rest = rest.slice(i + bit.length)
  }
  if (rest) parts.push({ text: rest, mark: false })

  return (
    <span className="highlight-fallback" data-on={on ? 'true' : 'false'}>
      {parts.map((p, i) =>
        p.mark ? (
          <mark key={i} className="lede-mark">
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        ),
      )}
    </span>
  )
}
