import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import WordsPullUp from '../components/animation/WordsPullUp'
import articlesData from '../data/articles.json'

export default function WritingPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-40 md:pt-52 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-6">
            Notes
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[-0.04em] mb-6" style={{ color: '#E1E0CC' }}>
            <WordsPullUp text="Writing" />
          </h1>
          <p className="text-primary/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Thoughts on AI agents, frontend development, and building as a one-person company.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="px-6 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-6">
            {articlesData.map(article => (
              <Link
                key={article.slug}
                to={`/writing/${article.slug}`}
                className="bg-[#212121] rounded-3xl p-8 flex items-center justify-between gap-6 no-underline group hover:bg-[#262626] transition-colors"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-gray-500 text-xs">{article.date}</span>
                    {article.tags.map(tag => (
                      <span key={tag} className="text-gray-500 text-xs tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-xl md:text-2xl mb-2 tracking-tight" style={{ color: '#E1E0CC' }}>
                    {article.title}
                  </h2>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {article.desc}
                  </p>
                </div>
                <div className="bg-[#2a2a2a] rounded-full p-4 shrink-0 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={20} className="text-[#E1E0CC]/60" />
                </div>
              </Link>
            ))}
          </div>

          {/* More on Douyin */}
          <div className="mt-12">
            <a
              href="https://www.douyin.com/user/22799129947"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#212121] rounded-full px-8 py-3 text-[#E1E0CC]/70 text-sm font-medium no-underline inline-flex items-center gap-2 hover:text-[#E1E0CC] transition-colors"
            >
              More on Douyin
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
