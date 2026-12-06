// The hi-fi prototype's main flow told as you scroll: the text steps scroll past while the screen beside them
// stays put and changes to match. Below 900 px each step simply shows its own screen.
import { useEffect, useRef, useState } from 'react'
import { Figure } from '@/components/Figure'
import { useLightbox } from '@/components/Lightbox'
import { hifiShot, SIZES_COLUMN } from '@/lib/media'

export interface FlowStep {
  shot: string
  title: string
  body: string
}

export function FlowStory({ steps }: { steps: FlowStep[] }) {
  const [active, setActive] = useState(0)
  const [js, setJs] = useState(false)
  const stepRefs = useRef<(HTMLLIElement | null)[]>([])
  const frameRef = useRef<HTMLButtonElement>(null)
  const open = useLightbox()
  const shots = steps.map((s) => hifiShot(s.shot))

  useEffect(() => {
    setJs(true)
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index))
        }
      },
      { rootMargin: '-46% 0px -50% 0px', threshold: 0 },
    )
    stepRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  const activeShot = shots[active]

  return (
    <div className="flow" data-js={js ? 'on' : 'off'}>
      <ol className="flow-steps">
        {steps.map((step, i) => (
          <li
            key={step.shot}
            ref={(el) => {
              stepRefs.current[i] = el
            }}
            data-index={i}
            className="flow-step"
            data-active={String(i === active)}
          >
            <h3>
              <b>{i + 1}</b>
              {step.title}
            </h3>
            <p>{step.body}</p>
            <div className="flow-inline">
              <Figure shot={shots[i]} caption="" sizes="100vw" />
            </div>
          </li>
        ))}
      </ol>

      <div className="flow-visual">
        <button
          ref={frameRef}
          type="button"
          className="flow-frame"
          onClick={() =>
            activeShot &&
            open({
              src: activeShot.src,
              srcSet: activeShot.srcSet,
              alt: activeShot.alt,
              caption: `Step ${active + 1}: ${steps[active].title}`,
              width: activeShot.width,
              height: activeShot.height,
              returnFocus: frameRef.current,
            })
          }
        >
          <span className="visually-hidden">Open a larger view: </span>
          {shots.map((shot, i) =>
            shot ? (
              <img
                key={shot.id}
                src={shot.src}
                srcSet={shot.srcSet}
                sizes={SIZES_COLUMN}
                width={shot.width}
                height={shot.height}
                alt={i === active ? shot.alt : ''}
                aria-hidden={i === active ? undefined : true}
                data-active={String(i === active)}
                loading={i < 2 ? 'eager' : 'lazy'}
                decoding="async"
              />
            ) : null,
          )}
        </button>
        <div className="flow-progress" aria-hidden="true">
          {steps.map((s, i) => (
            <span key={s.shot} data-on={String(i <= active)} />
          ))}
        </div>
        <p className="caption">
          Step {active + 1} of {steps.length}: {steps[active].title}
        </p>
      </div>
    </div>
  )
}
