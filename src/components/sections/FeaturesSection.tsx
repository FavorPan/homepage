import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import WordsPullUpMultiStyle from '../animation/WordsPullUpMultiStyle'

const CARD_EASE = [0.22, 1, 0.36, 1] as const

const ICON_BASE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2F'

const projectCards = [
  {
    num: '01',
    title: 'AI Daily Pulse.',
    icon: `${ICON_BASE}hf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85`,
    items: [
      'AI news aggregation',
      'Daily pulse tracking',
      'Efficient dev updates',
    ],
  },
  {
    num: '02',
    title: 'AI Skill Bridge.',
    icon: `${ICON_BASE}hf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85`,
    items: [
      'Cross-tool skill flow',
      'Workflow integration',
      'Seamless handoff',
    ],
  },
  {
    num: '03',
    title: 'Hermes Skill Cleaner.',
    icon: `${ICON_BASE}hf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85`,
    items: [
      'Skill library cleanup',
      'Redundancy removal',
      'Conflict reduction',
    ],
  },
]

function FeatureCard({
  children,
  index,
}: {
  children: React.ReactNode
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <motion.div
      ref={ref}
      className="bg-[#212121] rounded-2xl md:rounded-3xl p-5 sm:p-6 h-full"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: CARD_EASE,
      }}
    >
      {children}
    </motion.div>
  )
}

export default function FeaturesSection() {
  return (
    <section className="relative min-h-screen bg-black py-24 md:py-32 px-4 sm:px-6 overflow-hidden">
      {/* Subtle noise background */}
      <div className="bg-noise absolute inset-0 opacity-[0.15] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal mb-2">
            <WordsPullUpMultiStyle
              className="text-primary"
              segments={[{ text: 'Studio-grade workflows for solo builders.', className: 'text-primary' }]}
            />
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal">
            <WordsPullUpMultiStyle
              delay={0.1}
              segments={[{ text: 'Powered by code. Amplified by agents.', className: 'text-gray-500' }]}
            />
          </h3>
        </div>

        {/* 4-column card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 lg:h-[480px]">
          {/* Card 1 — video card */}
          <FeatureCard index={0}>
            <div className="relative w-full h-full min-h-[280px] lg:h-full rounded-xl md:rounded-2xl overflow-hidden">
              <video
                src="./videos/features-card1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div
                className="absolute bottom-0 left-0 right-0 p-5 text-lg md:text-xl"
                style={{ color: '#E1E0CC' }}
              >
                Where ideas ship.
              </div>
            </div>
          </FeatureCard>

          {/* Cards 2–4 — project cards */}
          {projectCards.map((card, i) => (
            <FeatureCard key={card.num} index={i + 1}>
              <div className="flex flex-col h-full">
                <img
                  src={card.icon}
                  alt=""
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover mb-5"
                />
                <h3
                  className="text-lg md:text-xl mb-4 leading-tight"
                  style={{ color: '#E1E0CC' }}
                >
                  <span className="text-gray-500 mr-2">{card.num}</span>
                  {card.title}
                </h3>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {card.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      <span className="text-gray-400 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 text-primary text-sm no-underline hover:gap-3 transition-all"
                >
                  Learn more
                  <ArrowRight size={16} className="-rotate-45" />
                </Link>
              </div>
            </FeatureCard>
          ))}
        </div>
      </div>
    </section>
  )
}
