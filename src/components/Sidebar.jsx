import { useEffect, useState } from 'react'
import logo from '../assets/logo.png'
import { FaSpotify, FaInstagram, FaFacebookF } from 'react-icons/fa'

const menu = ['Home', 'Music', 'Live', 'Contact']

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('home')
  const [open, setOpen] = useState(false)

  const scrollToSection = (id) => {
    const section = document.getElementById(id)
    if (!section) return

    section.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })

    setActiveSection(id)
    setOpen(false)
  }

  useEffect(() => {
    const sections = menu
      .map((item) => document.getElementById(item.toLowerCase()))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      {
        threshold: [0.15, 0.3, 0.5],
        rootMargin: '-20% 0px -35% 0px',
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed left-5 top-5 z-[70] grid h-12 w-12 place-items-center border border-white/10 bg-black/50 text-white backdrop-blur-xl lg:hidden"
      >
        <span className="text-xl">☰</span>
      </button>

      {open && (
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-[90] h-screen w-[130px] border-r border-white/5 bg-[#020207]/95 backdrop-blur-2xl transition-transform duration-500 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } lg:flex flex flex-col items-center`}
      >
        <div className="absolute right-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent" />

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="absolute right-3 top-3 text-white/40 lg:hidden"
        >
          ✕
        </button>

        <div className="relative mt-10 flex w-full justify-center">
          <div className="absolute inset-0 mx-auto h-32 w-32 rounded-full bg-purple-500/30 blur-[65px]" />

          <img
            src={logo}
            alt="Velvet Static"
            className="relative w-[130px] drop-shadow-[0_0_45px_rgba(168,85,247,.65)] transition duration-700 hover:scale-105"
          />
        </div>

        <nav className="relative mt-20 flex w-full flex-col items-center gap-8">
          {menu.map((item, index) => {
            const id = item.toLowerCase()
            const active = activeSection === id

            return (
              <button
                key={item}
                type="button"
                onClick={() => scrollToSection(id)}
                className="group relative flex w-[100px] items-center gap-3 text-left text-[10px] uppercase tracking-[0.3em] transition-all duration-500"
              >
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-500 ${
                    active
                      ? 'scale-125 bg-purple-500 shadow-[0_0_16px_#a855f7]'
                      : 'bg-white/15 group-hover:bg-white/30'
                  }`}
                />

                <span className={active ? 'text-white' : 'text-white/40'}>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className={active ? 'text-purple-300' : 'text-white/45'}>
                  {item}
                </span>
              </button>
            )
          })}
        </nav>

        <div className="mt-auto mb-10 flex w-full flex-col items-center gap-4">
          <a
            href="#"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/40 transition hover:border-[#1DB954] hover:text-[#1DB954]"
          >
            <FaSpotify size={14} />
          </a>

          <a
            href="#"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/40 transition hover:border-purple-500 hover:text-purple-300"
          >
            <FaInstagram size={14} />
          </a>

          <a
            href="#"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/40 transition hover:border-blue-500 hover:text-blue-400"
          >
            <FaFacebookF size={12} />
          </a>

          <span className="mt-4 text-center text-[8px] uppercase tracking-[0.25em] text-white/20">
            © Velvet Static
          </span>
        </div>
      </aside>
    </>
  )
}