import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WordsPullUp from '../animation/WordsPullUp'
import articlesData from '../../data/articles.json'

export default function WritingSection() {
  return (
    <section className="bg-black py-24 md:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.04em]"
            style={{ color: '#E1E0CC' }}
          >
            <WordsPullUp text="Writing" />
          </h2>
          <Link
            to="/writing"
            className="group inline-flex items-center gap-2 text-primary text-sm no-underline hover:gap-3 transition-all"
          >
            All articles
            <ArrowRight size={16} className="-rotate-45" />
          </Link>
        </div>

        {/* Articles list */}
        <div className="space-y-4">
          {articlesData.map(article => (
            <Link
              key={article.slug}
              to={`/writing/${article.slug}`}
              className="bg-[#212121] rounded-2xl md:rounded-3xl p-6 md:p-8 flex items-center justify-between gap-6 no-underline group hover:bg-[#262626] transition-colors"
            >
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-gray-500 text-xs">{article.date}</span>
                  {article.tags.map(tag => (
                    <span key={tag} className="text-gray-500 text-xs tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3
                  className="text-lg md:text-2xl mb-2 tracking-tight"
                  style={{ color: '#E1E0CC' }}
                >
                  {article.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                  {article.desc}
                </p>
              </div>
              <div className="bg-[#2a2a2a] rounded-full p-3 md:p-4 shrink-0 group-hover:translate-x-1 transition-transform">
                <ArrowRight size={18} className="text-[#E1E0CC]/60" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
