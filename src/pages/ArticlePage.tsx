import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import WordsPullUp from '../components/animation/WordsPullUp'
import articlesData from '../data/articles.json'
import codegraphContent from '../data/articles/codegraph-vs-codebase-memory.md?raw'
import superpowerContent from '../data/articles/superpower-vs-gstack.md?raw'

interface ArticleMeta {
  slug: string
  date: string
  readMinutes?: number
  tags: string[]
  title: string
  desc: string
}

// slug → markdown 正文。新增文章时：丢一个 .md 到 src/data/articles/，
// 在 articles.json 加一条记录，然后在这里加一行 import + 映射即可。
const articleContent: Record<string, string> = {
  'codegraph-vs-codebase-memory': codegraphContent,
  'superpower-vs-gstack': superpowerContent,
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>()
  const article = (articlesData as ArticleMeta[]).find(a => a.slug === slug)

  if (!article || !articleContent[article.slug]) {
    return (
      <div className="bg-black min-h-screen">
        <section className="pt-40 md:pt-52 pb-32 px-6">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/writing"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#E1E0CC] text-sm no-underline transition-colors"
            >
              <ArrowLeft size={16} />
              返回 Writing
            </Link>
            <h1
              className="text-4xl md:text-5xl tracking-[-0.03em] mt-8"
              style={{ color: '#E1E0CC' }}
            >
              文章不存在
            </h1>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-40 md:pt-52 pb-12 px-6">
        <div className="max-w-3xl mx-auto">
          <Link
            to="/writing"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#E1E0CC] text-sm no-underline transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Writing
          </Link>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-gray-500 text-xs">{article.date}</span>
            <span className="text-gray-500 text-xs">·</span>
            <span className="text-gray-500 text-xs">约 {article.readMinutes ?? 10} 分钟</span>
            <span className="text-gray-500 text-xs">·</span>
            {article.tags.map(tag => (
              <span key={tag} className="text-gray-600 text-xs">{tag}</span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.1] mb-6" style={{ color: '#E1E0CC' }}>
            <WordsPullUp text={article.title} />
          </h1>

          <p className="text-primary/70 text-base md:text-lg leading-relaxed">
            {article.desc}
          </p>
        </div>
      </section>

      {/* Article body */}
      <section className="px-6 pb-32">
        <div className="max-w-3xl mx-auto">
          <article className="prose-article">
            <ReactMarkdown>{articleContent[article.slug]}</ReactMarkdown>
          </article>

          {/* Back link */}
          <div className="mt-16">
            <Link
              to="/writing"
              className="inline-flex items-center gap-2 text-gray-500 hover:text-[#E1E0CC] text-sm no-underline transition-colors"
            >
              <ArrowLeft size={16} />
              返回 Writing
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
