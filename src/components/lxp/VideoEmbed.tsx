import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '../../lib/utils'

/**
 * VideoEmbed — a "lite YouTube" facade. Shows a thumbnail + play button and
 * only loads the heavy YouTube iframe AFTER the user clicks (fast page, no
 * cookies until play). Monochrome, ciamik, comfortable to watch in context.
 *
 * Usage (Astro): <VideoEmbed client:visible url="https://youtu.be/XXXX" title="..." />
 */

function youtubeId(input: string): string {
  // Accept a bare id or any common YouTube URL shape.
  if (/^[\w-]{11}$/.test(input)) return input
  try {
    const u = new URL(input)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1)
    if (u.searchParams.get('v')) return u.searchParams.get('v') as string
    const m = u.pathname.match(/\/(embed|shorts)\/([\w-]{11})/)
    if (m) return m[2]
  } catch {
    /* not a URL — fall through */
  }
  return input
}

export default function VideoEmbed({
  url,
  title,
  thumbnail,
  className,
}: {
  url: string
  title?: string
  thumbnail?: string
  className?: string
}) {
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(url)
  const poster = thumbnail || `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`

  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800',
        className,
      )}
    >
      <AnimatePresence mode="wait">
        {playing ? (
          <motion.iframe
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
            title={title || 'Video'}
            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <motion.button
            key="facade"
            type="button"
            onClick={() => setPlaying(true)}
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-label={title ? `Putar video: ${title}` : 'Putar video'}
            className="group absolute inset-0 h-full w-full"
          >
            <img
              src={poster}
              alt={title || 'Thumbnail video'}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              onError={(e) => {
                // maxres can be missing → fall back to hqdefault
                const el = e.currentTarget
                if (!el.dataset.fallback) {
                  el.dataset.fallback = '1'
                  el.src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`
                }
              }}
            />
            {/* darkening + grain for legible play button */}
            <span className="absolute inset-0 bg-gradient-to-t from-neutral-950/70 via-neutral-950/10 to-transparent" />

            {/* play button */}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg backdrop-blur transition-all duration-300 group-hover:scale-110 group-hover:bg-white sm:h-20 sm:w-20">
                <svg viewBox="0 0 24 24" fill="currentColor" className="relative ml-1 h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </span>

            {title && (
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-2 px-4 py-4 text-left sm:px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/70">Video</span>
                <span className="truncate text-sm font-medium text-white sm:text-base">{title}</span>
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
