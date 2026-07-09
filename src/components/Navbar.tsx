import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Writing', to: '/writing' },
  { label: 'Contact', to: '/contact' },
]

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="fixed top-0 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
        {navLinks.map(({ label, to }) => {
          const isActive = location.pathname === to
          const isMail = to.startsWith('mailto')
          const cls = `nav-link text-[10px] sm:text-xs md:text-sm ${isActive ? 'is-active' : ''}`

          if (isMail) {
            return (
              <a key={label} href={to} className={cls}>
                {label}
              </a>
            )
          }

          return (
            <Link key={label} to={to} className={cls}>
              {label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
