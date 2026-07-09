import { motion, useTransform, type MotionValue } from 'framer-motion'

interface AnimatedLetterProps {
  children: string
  progress: MotionValue<number>
  /** index / totalChars — start of this letter's reveal range */
  charProgress: number
}

/**
 * A single character whose opacity transitions from 0.2 to 1 based on the
 * scroll progress, over the range [charProgress - 0.1, charProgress + 0.05].
 * Creates a progressive text reveal tied to scroll position.
 */
export default function AnimatedLetter({
  children,
  progress,
  charProgress,
}: AnimatedLetterProps) {
  const opacity = useTransform(
    progress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1]
  )

  const isSpace = children === ' '

  return (
    <motion.span
      style={{ opacity }}
      className={isSpace ? 'inline-block w-[0.3em]' : 'inline-block'}
    >
      {isSpace ? ' ' : children}
    </motion.span>
  )
}
