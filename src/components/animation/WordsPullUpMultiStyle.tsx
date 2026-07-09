import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface Segment {
  text: string
  className?: string
}

interface WordsPullUpMultiStyleProps {
  segments: Segment[]
  className?: string
  delay?: number
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Takes an array of {text, className} segments, splits all into individual
 * words preserving per-word className. Same pull-up animation as WordsPullUp.
 * Words are wrapped in inline-flex flex-wrap justify-center.
 */
export default function WordsPullUpMultiStyle({
  segments,
  className = '',
  delay = 0,
}: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  // Flatten segments into words, keeping each word's className and spacing.
  const words: { word: string; className?: string; spaceAfter: boolean }[] = []
  segments.forEach((seg, segIdx) => {
    const segWords = seg.text.split(' ').filter(w => w.length > 0)
    segWords.forEach((w, wIdx) => {
      words.push({
        word: w,
        className: seg.className,
        spaceAfter: !(segIdx === segments.length - 1 && wIdx === segWords.length - 1),
      })
    })
  })

  return (
    <span ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {words.map((item, i) => (
        <span key={i} className="inline-flex">
          <motion.span
            className={`inline-block ${item.className ?? ''}${item.spaceAfter ? ' mr-[0.25em]' : ''}`}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{
              duration: 0.6,
              delay: delay + i * 0.08,
              ease: EASE,
            }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
