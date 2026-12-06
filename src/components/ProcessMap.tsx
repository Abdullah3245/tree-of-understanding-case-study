// The case study drawn as a small concept map, the way the product draws a subject. The stage being read is in
// focus, the stages either side stay readable, and the rest fade. Selecting a stage scrolls to it.
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { EDGES, ROLE_TEXT, STAGES } from '@/content/stages'
import { scrollToId } from '@/lib/smooth-scroll'

export function ProcessMap({ active }: { active: string }) {
  const activeIndex = Math.max(
    0,
    STAGES.findIndex((s) => s.id === active),
  )
  const listRef = useRef<HTMLOListElement>(null)
  const [draw, setDraw] = useState<'pending' | 'done' | undefined>(undefined)

  // The links draw themselves the first time the map comes into view. They are visible by default, so the
  // map is complete even if this never runs.
  useEffect(() => {
    const el = listRef.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setDraw('pending')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setDraw('done')
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    const fallback = window.setTimeout(() => setDraw('done'), 8000)
    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [])

  // In the narrow layout the map is a horizontal strip: keep the active stage in view without moving the page.
  useEffect(() => {
    const list = listRef.current
    if (!list || list.scrollWidth <= list.clientWidth) return
    const node = list.querySelector<HTMLElement>(`[data-stage="${STAGES[activeIndex]?.id}"]`)
    if (!node) return
    const left = node.offsetLeft - (list.clientWidth - node.offsetWidth) / 2
    list.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [activeIndex])

  return (
    <>
      <h2 className="pmap-title" id="pmap-title">
        How the project unfolded
      </h2>
      <ol className="pmap" ref={listRef} data-draw={draw} aria-labelledby="pmap-title">
        {STAGES.map((stage, i) => {
          const near = Math.abs(i - activeIndex) <= 1
          const edgeNear = i === activeIndex || i === activeIndex - 1
          const current = i === activeIndex
          return (
            <li key={stage.id} className="pmap-item" data-focus={near ? 'near' : 'faded'}>
              <a
                href={`#${stage.id}`}
                className="pmap-node"
                data-stage={stage.id}
                aria-current={current ? 'step' : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(stage.id)
                }}
              >
                <span>{stage.label}</span>
                {stage.role && (
                  <>
                    <span className="pmap-role" data-role={stage.role} aria-hidden="true" />
                    <span className="visually-hidden">, {ROLE_TEXT[stage.role]}</span>
                  </>
                )}
              </a>
              {i < EDGES.length && (
                <div className="pmap-edge" data-focus={edgeNear ? 'near' : 'faded'} aria-hidden="true">
                  <span className="pmap-edge-line" style={{ '--i': i } as CSSProperties} />
                  <span className="pmap-edge-label" style={{ '--i': i } as CSSProperties}>
                    {EDGES[i]}
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <ul className="pmap-legend">
        <li>
          <span className="pmap-role" data-role="led" aria-hidden="true" />
          I led this stage
        </li>
        <li>
          <span className="pmap-role" data-role="helped" aria-hidden="true" />
          I contributed
        </li>
        <li>
          <span className="pmap-role" data-role="team" aria-hidden="true" />
          Team work
        </li>
      </ul>
    </>
  )
}
