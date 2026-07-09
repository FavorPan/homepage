import { Github, Twitter, Globe, Mail } from 'lucide-react'
import WordsPullUp from '../components/animation/WordsPullUp'
import avatar from '../../assets/images/avatar.jpg'
import profileData from '../data/profile.json'

const socials = [
  { Icon: Github, platform: 'GitHub', label: 'Professional', url: 'https://github.com/FavorPan', handle: 'FavorPan' },
  { Icon: Twitter, platform: 'X', label: 'Social', url: 'https://x.com/FavorPan', handle: '@FavorPan' },
  { Icon: Globe, platform: 'Douyin', label: 'Creator', url: 'https://www.douyin.com/user/22799129947', handle: 'Favor Pan' },
]

export default function ContactPage() {
  return (
    <div className="bg-black min-h-screen">
      {/* Header */}
      <section className="pt-40 md:pt-52 pb-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-6">
            Connect
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl tracking-[-0.04em] mb-6" style={{ color: '#E1E0CC' }}>
            <WordsPullUp text="Contact" />
          </h1>
          <p className="text-primary/70 text-base md:text-lg max-w-2xl leading-relaxed">
            Find me on these platforms or reach out directly.
          </p>
        </div>
      </section>

      {/* Avatar */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <img
              src={avatar}
              alt="FavorPan"
              className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover"
            />
        </div>
      </section>

      {/* Social links */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-6">
            Social
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {socials.map(({ Icon, platform, label, url, handle }) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#212121] rounded-2xl p-6 no-underline block group hover:bg-[#262626] transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Icon size={20} className="text-[#E1E0CC]/60" />
                  <span className="text-gray-500 text-xs tracking-wide">{label}</span>
                </div>
                <div className="text-lg font-medium mb-1" style={{ color: '#E1E0CC' }}>{platform}</div>
                <div className="text-gray-400 text-sm">{handle}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <section className="px-6 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="w-full h-px bg-[#212121]" />
        </div>
      </section>

      {/* Direct contact */}
      <section className="px-6 pb-32">
        <div className="max-w-6xl mx-auto">
          <div className="text-primary text-[10px] sm:text-xs tracking-widest uppercase mb-6">
            Direct
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#212121] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Mail size={20} className="text-[#E1E0CC]/60" />
                <span className="text-gray-500 text-xs tracking-wide">Email</span>
              </div>
              <a
                href={`mailto:${profileData.contact.email}`}
                className="text-base no-underline hover:text-[#E1E0CC]/80 transition-colors"
                style={{ color: '#E1E0CC' }}
              >
                {profileData.contact.email}
              </a>
            </div>
            <div className="bg-[#212121] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[#E1E0CC]/60 text-sm">WeChat</span>
              </div>
              <p className="text-base" style={{ color: '#E1E0CC' }}>
                {profileData.contact.wechat}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
