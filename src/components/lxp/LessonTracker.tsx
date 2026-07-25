import { useEffect } from 'react'
import { recordLesson } from '../../lib/recent'

/**
 * Invisible island — records "this lesson was opened just now" on mount.
 * Drop one into every lesson layout: <LessonTracker client:load type=".." title={..} href={Astro.url.pathname} />
 */
export default function LessonTracker({ type, title, href }: { type: string; title: string; href: string }) {
  useEffect(() => {
    recordLesson({ type, title, href })
  }, [type, title, href])
  return null
}
