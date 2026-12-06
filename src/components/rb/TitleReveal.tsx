// The hero title. Uses React Bits Pro's StaggeredText when its licensed source is installed locally
// (src/components/react-bits, git-ignored) and an equivalent Motion stagger when it is not.
import type { ComponentType, ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface StaggeredTextProps {
  text: string
  as?: 'span'
  segmentBy?: 'chars' | 'words' | 'lines'
  delay?: number
  duration?: number
  easing?: (t: number) => number
  direction?: 'top' | 'bottom' | 'left' | 'right'
  blur?: boolean
  className?: string
}

const vendor = import.meta.glob<{ default: ComponentType<StaggeredTextProps> }>('../react-bits/staggered-text.tsx', {
  eager: true,
})
const StaggeredText = Object.values(vendor)[0]?.default

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t))

export function TitleReveal({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  let visual: ReactNode = text
  if (!reduce && StaggeredText) {
    visual = (
      <StaggeredText
        as="span"
        text={text}
        segmentBy="words"
        delay={120}
        duration={1}
        easing={easeOutExpo}
        direction="bottom"
        blur
      />
    )
  } else if (!reduce) {
    visual = words.map((word, i) => (
      <motion.span
        key={i}
        style={{ display: 'inline-block' }}
        initial={{ opacity: 0, y: '0.4em', filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
      >
        {word}
        {i < words.length - 1 ? ' ' : ''}
      </motion.span>
    ))
  }

  return (
    <h1 className={className}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true" className="title-reveal">
        {visual}
      </span>
    </h1>
  )
}
