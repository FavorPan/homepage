import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WordsPullUp from '../animation/WordsPullUp'
import WordsPullUpMultiStyle from '../animation/WordsPullUpMultiStyle'
import avatar from '../../../assets/images/avatar.jpg'

const EASE = [0.16, 1, 0.3, 1] as const

const description =
  'FavorPan is a frontend developer building agents to solve real problems — exploring AI agents and the one-person company model, turning ideas into products through code.'

export default function HeroSection() {
  return (
    <section className="relative h-screen p-4 md:p-6">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background video */}
        <video
          src="./videos/hero-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none" />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

        {/* About card — bottom-left of hero */}
        <motion.div
          className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 z-20 w-[280px] sm:w-[320px] md:w-[360px]"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
        >
          <div className="bg-[#101010]/90 backdrop-blur-sm rounded-2xl p-5 md:p-6">
            <div className="flex items-center gap-4 mb-4">
              <img
                src={avatar}
                alt="FavorPan"
                className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover"
              />
              <div>
                <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase">
                  Frontend developer
                </div>
                <div className="text-base md:text-lg" style={{ color: '#E1E0CC' }}>
                  FavorPan
                </div>
              </div>
            </div>

            <h2 className="text-lg md:text-xl leading-[1.1] mb-4">
              <WordsPullUpMultiStyle
                segments={[
                  { text: 'I am FavorPan,', className: 'font-normal' },
                  { text: 'an AI agent builder.', className: 'italic font-serif' },
                ]}
              />
            </h2>

            <Link
              to="/projects"
              className="group bg-primary rounded-full pl-4 pr-1.5 py-1.5 inline-flex items-center gap-2 hover:gap-3 transition-all no-underline"
            >
              <span className="text-black font-medium text-xs sm:text-sm">
                Explore work
              </span>
              <span className="bg-black rounded-full w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center transition-transform group-hover:scale-110">
                <ArrowRight size={14} className="text-[#E1E0CC]" />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Hero heading — top-left */}
        <div className="absolute top-16 sm:top-20 md:top-24 left-0 right-0 p-4 sm:p-6 md:p-10 lg:p-14 pointer-events-none">
          <div className="flex justify-start">
            <motion.h1
              className="font-medium leading-[0.85] tracking-[-0.07em] text-[18vw] sm:text-[16vw] md:text-[15vw] lg:text-[14vw] xl:text-[13vw] 2xl:text-[13vw]"
              style={{ color: '#E1E0CC' }}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            >
              <WordsPullUp text="FavorPan" showAsterisk />
            </motion.h1>
          </div>
        </div>

        {/* Description — bottom right (above heading band) */}
        <motion.p
          className="hidden md:block absolute bottom-4 right-6 md:bottom-10 md:right-10 lg:bottom-14 lg:right-14 max-w-xs text-primary/70 text-xs md:text-sm z-10 pointer-events-none"
          style={{ lineHeight: 1.2 }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}
