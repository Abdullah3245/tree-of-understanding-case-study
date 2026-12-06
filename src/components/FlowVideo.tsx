// The walkthrough recording with chapters. Each chapter jumps to the moment that state appears, and the
// chapter being played is marked as the video runs.
import { useEffect, useRef, useState } from 'react'
import type { Walkthrough } from '@/lib/media'

const fmt = (t: number) => {
  const s = Math.floor(t)
  return `0:${String(s).padStart(2, '0')}`
}

export function FlowVideo({ video, labels }: { video: Walkthrough; labels?: string[] }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [time, setTime] = useState(0)
  const focusVideo = useRef(false)

  // The Play button disappears once the video starts, so move focus to the video and its controls.
  useEffect(() => {
    if (started && focusVideo.current) {
      focusVideo.current = false
      ref.current?.focus()
    }
  }, [started])

  let current = 0
  video.steps.forEach((s, i) => {
    if (time >= s.t - 0.05) current = i
  })

  const play = (at?: number) => {
    const v = ref.current
    if (!v) return
    if (typeof at === 'number') v.currentTime = at
    setStarted(true)
    void v.play().catch(() => {})
  }

  return (
    <div className="video-wrap">
      <div className="video-frame">
        <video
          ref={ref}
          muted
          playsInline
          preload="metadata"
          poster={video.poster}
          width={video.width}
          height={video.height}
          controls={started}
          onPlay={() => setStarted(true)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          aria-label="Screen recording of the working app"
          aria-describedby="walkthrough-description"
        >
          <source src={video.webm} type="video/webm" />
          <source src={video.mp4} type="video/mp4" />
        </video>
        {!started && (
          <button
            type="button"
            className="video-play"
            onClick={() => {
              focusVideo.current = true
              play()
            }}
          >
            <span>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
              </svg>
              Play the walkthrough
              <small>{Math.round(video.durationSeconds)} seconds</small>
            </span>
          </button>
        )}
      </div>
      <div>
        <h3 className="video-chapters-title" id="chapters-title">
          Chapters
        </h3>
        <ol className="video-chapters" aria-labelledby="chapters-title">
          {video.steps.map((step, i) => (
            <li key={step.t}>
              <button type="button" aria-current={started && i === current ? 'true' : undefined} onClick={() => play(step.t)}>
                <time>{fmt(step.t)}</time>
                <span>{labels?.[i] ?? step.label}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
      <p className="visually-hidden" id="walkthrough-description">
        {video.description}
      </p>
    </div>
  )
}
