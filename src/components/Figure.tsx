import { useId, useRef } from 'react'
import { motion } from 'motion/react'
import { useLightbox } from '@/components/Lightbox'
import type { Shot } from '@/lib/media'
import { SIZES_COLUMN } from '@/lib/media'
import { cn } from '@/lib/utils'

interface Props {
  shot: Shot | undefined
  caption?: string
  sizes?: string
  className?: string
  eager?: boolean
}

/** A screenshot that opens in the image viewer. Renders nothing if the screen was not captured. */
export function Figure({ shot, caption, sizes = SIZES_COLUMN, className, eager }: Props) {
  const open = useLightbox()
  const layoutId = `shot-${useId()}`
  const buttonRef = useRef<HTMLButtonElement>(null)
  if (!shot) return null
  const text = caption ?? shot.caption

  return (
    <figure className={cn('figure', className)}>
      <button
        ref={buttonRef}
        type="button"
        className="zoomable"
        onClick={() =>
          open({
            src: shot.src,
            srcSet: shot.srcSet,
            alt: shot.alt,
            caption: text,
            width: shot.width,
            height: shot.height,
            layoutId,
            returnFocus: buttonRef.current,
          })
        }
      >
        <span className="visually-hidden">Open a larger view: </span>
        <motion.img
          layoutId={layoutId}
          className="shot"
          src={shot.src}
          srcSet={shot.srcSet}
          sizes={sizes}
          width={shot.width}
          height={shot.height}
          alt={shot.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
        />
      </button>
      {text && <figcaption className="caption">{text}</figcaption>}
    </figure>
  )
}
