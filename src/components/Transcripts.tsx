// The full interviews, one panel per participant. A panel opens to its full height and closes back down.
import { useId, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { INTERVIEWS, type Interview } from '@/content/transcripts'

const EASE = [0.22, 1, 0.36, 1] as const

function TranscriptPanel({ interview }: { interview: Interview }) {
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const regionId = useId()

  return (
    <div className="transcript" data-open={open ? 'true' : 'false'}>
      <h4 className="transcript-heading">
        <button
          type="button"
          className="transcript-toggle"
          aria-expanded={open}
          aria-controls={open ? regionId : undefined}
          onClick={() => setOpen((o) => !o)}
        >
          <span>Interview with {interview.label}</span>
          <span className="transcript-count">{interview.turns.length} questions</span>
          <svg className="transcript-chevron" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={regionId}
            role="region"
            aria-label={`Interview with ${interview.label}`}
            className="transcript-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.55, ease: EASE }}
          >
            <dl className="qa">
              {interview.turns.map((turn) => (
                <div key={turn.q} className="qa-turn">
                  <dt>
                    <span className="qa-who">Abdullah</span>
                    {turn.q}
                  </dt>
                  <dd>
                    <span className="qa-who">{interview.label}</span>
                    {turn.a}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Transcripts() {
  return (
    <div className="transcripts">
      {INTERVIEWS.map((interview) => (
        <TranscriptPanel key={interview.id} interview={interview} />
      ))}
    </div>
  )
}
