import { Link } from 'react-router-dom'
import { Github, Twitter, Globe } from 'lucide-react'

const socials = [
  { Icon: Github, href: 'https://github.com/FavorPan', label: 'GitHub' },
  { Icon: Twitter, href: 'https://x.com/FavorPan', label: 'X' },
  { Icon: Globe, href: 'https://www.douyin.com/user/22799129947', label: 'Douyin' },
]

export default function Footer() {
  return (
    <footer className="bg-black pt-16 pb-12 px-6 border-t border-[#212121]">
      <div className="max-w-6xl mx-auto flex flex-col items-center gap-8">
        <div className="flex justify-center gap-4">
          {socials.map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="rounded-full p-4 text-[#E1E0CC]/60 hover:text-[#E1E0CC] hover:bg-[#212121] transition-all"
            >
              <Icon size={20} />
            </a>
          ))}
        </div>

        <p className="text-gray-500 text-sm">
          FavorPan &copy; {new Date().getFullYear()} —{' '}
          <Link to="/contact" className="text-gray-500 hover:text-[#E1E0CC] transition-colors no-underline">
            Get in touch
          </Link>
        </p>
      </div>
    </footer>
  )
}
