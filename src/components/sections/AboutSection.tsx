import { useRef } from 'react'
import { useScroll } from 'framer-motion'
import WordsPullUpMultiStyle from '../animation/WordsPullUpMultiStyle'
import AnimatedLetter from '../animation/AnimatedLetter'

const bodyText =
  'Over the past years, I have built agents and tools to solve real pain points — from AI news aggregation to cross-tool skill distribution. Currently focused on the one-person company model: amplifying individual output with code and agents.'

export default function AboutSection() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = bodyText.split('')

  return (
    <section className="bg-black py-24 md:py-36 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Heading — third multi-style line */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-[0.95] sm:leading-[0.9] mb-12 md:mb-16">
          <WordsPullUpMultiStyle
            segments={[
              {
                text: 'I turn ideas into products with code and agents.',
                className: 'font-normal',
              },
            ]}
          />
        </h2>

        {/* Body — scroll-linked character opacity */}
        <p
          ref={ref}
          className="text-[#DEDBC8] text-xs sm:text-sm md:text-base max-w-2xl mx-auto"
          style={{ lineHeight: 1.6 }}
        >
          {chars.map((char, i) => {
            const charProgress = i / chars.length
            return (
              <AnimatedLetter
                key={i}
                progress={scrollYProgress}
                charProgress={charProgress}
              >
                {char === ' ' ? ' ' : char}
              </AnimatedLetter>
            )
          })}
        </p>
      </div>
    </section>
  )
}
