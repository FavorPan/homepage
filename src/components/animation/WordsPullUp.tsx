import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

interface WordsPullUpProps {
  text: string
  className?: string
  /** Add a superscript asterisk after the last character of the final word. */
  showAsterisk?: boolean
  delay?: number
}

const EASE = [0.16, 1, 0.3, 1] as const

/**
 * Splits text by spaces; each word slides up from y:20 with a staggered
 * 0.08s delay, triggered when the container scrolls into view (once).
 */
export default function WordsPullUp({
  text,
  className = '',
  showAsterisk = false,
  delay = 0,
}: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1
        const renderWord = () => {
          if (showAsterisk && isLast) {
            return (
              <>
                {word.slice(0, -1)}
                <span className="relative inline-block">
                  {word.slice(-1)}
                  <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">*</span>
                </span>
              </>
            )
          }
          return word
        }
        return (
          <span key={i} className="inline-flex">
            <motion.span
              className={`inline-block${!isLast ? ' mr-[0.25em]' : ''}`}
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{
                duration: 0.6,
                delay: delay + i * 0.08,
                ease: EASE,
              }}
            >
              {renderWord()}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
