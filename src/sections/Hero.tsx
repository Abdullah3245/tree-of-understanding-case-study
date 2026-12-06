import { motion, useReducedMotion } from 'motion/react'
import { Figure } from '@/components/Figure'
import { Highlight } from '@/components/rb/Highlight'
import { TitleReveal } from '@/components/rb/TitleReveal'
import { appShot, SIZES_WIDE } from '@/lib/media'

// U+2060 (word joiner) after a hyphen stops "front-end" and "hi-fi" from breaking across lines; it is invisible
// and screen readers skip it.
const WJ = '\u2060'
const LEDE = `A study app that organizes course files around the ideas they cover. I led the user research and the front-${WJ}end build that turned our hi-${WJ}fi prototype into a working app.`

const META: [string, string][] = [
  ['My role', 'User research lead and front-end lead'],
  ['I also helped with', 'The synopsis, the hi-fi prototype, and team and TA meetings'],
  ['Project', 'Team project for an HCI course, Fall 2026'],
  ['Built with', 'React, TypeScript, Vite and Tailwind CSS'],
]

const EASE = [0.16, 1, 0.3, 1] as const

/** Wraps words such as "front-end" so a line never breaks at their hyphen. */
const keepHyphenatedWords = (text: string) =>
  text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )

export function Hero() {
  const reduce = useReducedMotion()

  return (
    <header className="hero">
      <div className="shell">
        <div className="hero-bar">
          <a className="hero-name" href="https://abdullahgoher.com">
            Abdullah Goher
          </a>
          <a href="https://github.com/Abdullah3245/Tree_of_understanding">Source code on GitHub</a>
        </div>

        <div className="hero-intro">
          <TitleReveal className="hero-title" text="Tree of Understanding" />
          <p className="hero-lede">
            <Highlight text={LEDE} bits={['led the user research', `the front-${WJ}end build`]} delay={0.45} immediate />
          </p>
          <motion.dl
            className="hero-meta"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1, ease: EASE }}
          >
            {META.map(([term, detail]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{keepHyphenatedWords(detail)}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          className="hero-shot"
          initial={reduce ? false : { clipPath: 'inset(18% 7% 0% 7% round 10px)', y: 56, opacity: 0.4 }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 10px)', y: 0, opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.75, ease: EASE }}
        >
          <Figure
            shot={appShot('app-map-bfs')}
            caption="The working app. Selecting BFS keeps the concepts it connects to in focus, fades the rest, and lists its files."
            sizes={SIZES_WIDE}
            eager
          />
        </motion.div>
      </div>
    </header>
  )
}
