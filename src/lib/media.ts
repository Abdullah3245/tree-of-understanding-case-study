// Typed access to the captured screens, the walkthrough video and the Requirement Lab run.
import appManifest from '@/content/media-app.json'
import hifiManifest from '@/content/media-hifi.json'

/** Media paths are relative so the built site works from any GitHub Pages sub-path. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`

export interface Shot {
  id: string
  src: string
  srcSet: string
  width: number
  height: number
  alt: string
  caption?: string
}

interface AppImage {
  id: string
  files: Record<'1200' | '2400', string>
  width: number
  height: number
  alt: string
}

interface HifiImage {
  id: string
  files: Record<'1000' | 'full', string>
  width: number
  height: number
  alt: string
  caption?: string
}

const appImages = appManifest.images as AppImage[]
const hifiImages = hifiManifest.images as HifiImage[]

export function appShot(id: string): Shot | undefined {
  const im = appImages.find((i) => i.id === id)
  if (!im) return undefined
  return {
    id: im.id,
    src: asset(im.files['1200']),
    srcSet: `${asset(im.files['1200'])} 1200w, ${asset(im.files['2400'])} 2400w`,
    width: im.width,
    height: im.height,
    alt: im.alt,
  }
}

export function hifiShot(id: string): Shot | undefined {
  const im = hifiImages.find((i) => i.id === id)
  if (!im) return undefined
  return {
    id: im.id,
    src: asset(im.files['1000']),
    srcSet: `${asset(im.files['1000'])} 1000w, ${asset(im.files.full)} ${im.width}w`,
    width: im.width,
    height: im.height,
    alt: im.alt,
    caption: im.caption,
  }
}

export interface VideoStep {
  t: number
  label: string
}

export interface Walkthrough {
  mp4: string
  webm: string
  poster: string
  width: number
  height: number
  durationSeconds: number
  description: string
  steps: VideoStep[]
}

const v = appManifest.video
export const walkthrough: Walkthrough = {
  mp4: asset(v.mp4),
  webm: asset(v.webm),
  poster: asset(v.poster),
  width: v.width,
  height: v.height,
  durationSeconds: v.durationSeconds,
  description: v.description,
  steps: v.steps,
}

/** Content width for `sizes`: the column beside the process map on desktop, the full width below 1100 px. */
export const SIZES_COLUMN = '(min-width: 1360px) 940px, (min-width: 1100px) 66vw, 100vw'
export const SIZES_WIDE = '(min-width: 1360px) 1250px, 100vw'
