import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Sidebar from '../components/Sidebar'

import hero from '../assets/hero-banner-desktop.png'
import logo from '../assets/logo.png'
import nocturne from '../assets/nocturne-cover.png'
import midnight from '../assets/midnight-confession-cover.png'
import ghosts from '../assets/ghost-we-keep-cover.png'
import decay from '../assets/beautiful-decay-cover.png'
import fade from '../assets/fade-into-static-cover.png'
import flames from '../assets/flames-cover.png'
import farAway from '../assets/far-away-cover.png'
import singer from '../assets/singer-cover.png'
import footerBanner from '../assets/footer-banner-desktop.png'

import midnightAudio from '../audio/midnight-confession.mp3'

const albums = [
  { year: '2019', title: 'Nocturne', image: nocturne, duration: '3:51' },
  { year: '2021', title: 'Midnight Confessions', image: midnight, duration: '3:47', audio: midnightAudio },
  { year: '2023', title: 'Ghosts We Keep', image: ghosts, duration: '4:02' },
  { year: '2024', title: 'Beautiful Decay', image: decay, duration: '3:36' },
  { year: '2025', title: 'Fade Into Static', image: fade, duration: '4:21' },
  { year: '2026', title: 'Flames', image: flames, duration: '3:58' },
  { year: '2026', title: 'Far Away', image: farAway, duration: '4:09' },
]

const shows = [
  ['14', 'CZE', 'Warszawa', 'Niebo'],
  ['21', 'CZE', 'Kraków', 'Hype Park'],
  ['05', 'LIP', 'Berlin', 'Franzz Club'],
]

export default function Home() {
  const [activeAlbum, setActiveAlbum] = useState(1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  const audioRef = useRef(null)

  const currentAlbum = albums[activeAlbum]
  const currentAudio = currentAlbum.audio || null

const waveform = useMemo(
  () => [
    18, 35, 28, 54, 42, 66, 31, 48, 73, 39, 58, 24,
    44, 69, 52, 37, 61, 76, 46, 29, 55, 70, 33, 49,
    64, 41, 27, 57, 82, 60, 38, 45, 71, 53, 34, 62,
    78, 50, 30, 43, 59, 74, 56, 36, 68, 47, 25, 51,
    80, 63, 40, 58, 72, 44, 32, 67, 83, 55, 39, 49,
    65, 75, 46, 28, 60, 79, 52, 35, 69, 57, 31, 45,
    73, 61, 42, 26, 54, 81, 64, 48, 36, 70, 59, 33,
    50, 77, 62, 41, 29, 56, 84, 66, 47, 38, 71, 53,
    34, 63, 79, 51, 27, 46, 68, 74, 58, 40, 32, 55,
    82, 65, 49, 37, 60, 76, 44, 30, 52, 69, 57, 35,
  ],
  []
)

  const nextAlbum = () => {
    setActiveAlbum((prev) => (prev + 1) % albums.length)
  }

  const prevAlbum = () => {
    setActiveAlbum((prev) => (prev - 1 + albums.length) % albums.length)
  }

  const visibleAlbums = [-2, -1, 0, 1, 2].map((offset) => {
    const index = (activeAlbum + offset + albums.length) % albums.length

    return {
      ...albums[index],
      index,
      active: offset === 0,
      offset,
    }
  })

  const togglePlay = async () => {
    const audio = audioRef.current

    if (!audio || !currentAudio) return

    try {
      if (audio.paused) {
        await audio.play()
        setIsPlaying(true)
      } else {
        audio.pause()
        setIsPlaying(false)
      }
    } catch (error) {
      console.error('Audio play error:', error)
      setIsPlaying(false)
    }
  }

  const seekAudio = (index) => {
    const audio = audioRef.current

    if (!audio || !currentAudio || !audio.duration) return

    const nextProgress = index / (waveform.length - 1)
    audio.currentTime = audio.duration * nextProgress
    setProgress(nextProgress * 100)
  }

  useEffect(() => {
    const audio = audioRef.current

    if (!audio) return

    audio.pause()
    audio.currentTime = 0
    setIsPlaying(false)
    setProgress(0)

    if (currentAudio) {
      audio.load()
    }
  }, [activeAlbum, currentAudio])

  return (
    <main className="min-h-screen bg-[#020207] text-white selection:bg-purple-500/40">
      <Sidebar />

      <audio
        ref={audioRef}
        src={currentAudio || ''}
        preload="metadata"
        onTimeUpdate={(event) => {
          const audio = event.currentTarget
          const value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0
          setProgress(value)
        }}
        onLoadedMetadata={() => setProgress(0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false)
          setProgress(0)
        }}
      />

      <div className="lg:pl-[150px]">
        <section
          id="home"
          className="relative min-h-screen overflow-hidden border-b border-white/10"
        >
          <img
            src={hero}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020207] via-transparent to-transparent" />

          <div className="relative z-10 flex min-h-screen items-center px-7 py-24 md:px-16 xl:px-24">
            <div className="max-w-3xl">
              <p className="mb-8 text-xs uppercase tracking-[0.45em] text-purple-300">
                // Muzyka na 3 w nocy
              </p>

              <h1 className="font-serif text-7xl leading-[0.88] tracking-tight md:text-8xl xl:text-[145px]">
                Velvet <br /> Static
              </h1>

              <p className="mt-8 max-w-xl text-xs uppercase leading-7 tracking-[0.28em] text-white/55 md:text-sm">
                Dark pop / alternative electronic. Szeptane wokale.
                Filmowe historie dla tych, którzy nie mogą zasnąć.
              </p>

              <a
                href="#music"
                className="mt-10 inline-flex items-center gap-8 border-b border-purple-500 pb-3 text-xs uppercase tracking-[0.28em] text-white/80 transition hover:gap-12 hover:text-purple-300"
              >
                Posłuchaj na Spotify <span>→</span>
              </a>
            </div>
          </div>
        </section>

        <section
          id="music"
          className="relative overflow-hidden border-b border-white/10 bg-[#020207] px-7 py-20 md:px-14 xl:px-20"
        >
          <div className="grid items-center gap-10 xl:grid-cols-[300px_1fr]">
            <div className="relative z-10">
              <div className="mb-7 flex items-center gap-5">
                <span className="text-[10px] tracking-[0.35em] text-purple-400">
                  01
                </span>
                <span className="h-px w-12 bg-purple-500/30" />
              </div>

              <h2 className="text-[24px] uppercase leading-[1.45] tracking-[0.16em] text-white">
                Każdy album <br />
                opowiada <br />
                jedną <span className="text-purple-400">historię.</span>
              </h2>

              <p className="mt-7 max-w-[260px] text-[13px] leading-7 text-white/38">
                Velvet Static to film zapisany dźwiękiem. Intymne narracje,
                nocne ulice, szeptane słowa i elektroniczne emocje.
              </p>

              <a
                href="#"
                className="mt-10 inline-flex items-center gap-8 border-b border-purple-500 pb-3 text-[10px] uppercase tracking-[0.28em] text-white/60 transition hover:text-purple-300"
              >
                Zobacz całą dyskografię <span>→</span>
              </a>
            </div>

            <div className="relative flex min-w-0 items-center justify-center overflow-hidden py-8">
              <button
                type="button"
                onClick={prevAlbum}
                className="absolute left-2 z-30 text-4xl text-white/45 transition hover:text-purple-300"
              >
                ‹
              </button>

              <motion.div
  layout
  drag="x"
  dragConstraints={{ left: 0, right: 0 }}
  dragElastic={0.15}
  dragMomentum={false}
  onDragEnd={(_, info) => {
    if (info.offset.x < -60) nextAlbum()
    if (info.offset.x > 60) prevAlbum()
  }}
  className="flex cursor-grab items-center gap-1 active:cursor-grabbing"
>
                <AnimatePresence mode="popLayout" initial={false}>
                  {visibleAlbums.map((album) => (
                    <motion.article
                      layout
                      key={`${album.title}-${album.index}`}
                      onClick={() => setActiveAlbum(album.index)}
                      initial={{
                        opacity: 0,
                        scale: 0.88,
                        x: album.offset > 0 ? 80 : -80,
                        filter: 'blur(8px)',
                      }}
                      animate={{
                        opacity: album.active ? 1 : 0.55,
                        scale: album.active ? 1 : 0.92,
                        x: 0,
                        filter: 'blur(0px)',
                      }}
                      exit={{
                        opacity: 0,
                        scale: 0.88,
                        x: album.offset > 0 ? -80 : 80,
                        filter: 'blur(8px)',
                      }}
                      transition={{
                        duration: 0.65,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={`group relative shrink-0 cursor-pointer overflow-hidden border bg-white/[0.025] ${
  album.active
    ? 'z-10 h-[330px] w-[215px] border-purple-500 shadow-[0_0_45px_rgba(168,85,247,.24)] md:h-[355px] md:w-[235px]'
    : 'h-[285px] w-[155px] border-white/10 hover:opacity-85 md:h-[315px] md:w-[190px]'
}`}
                    >
                      <img
                        src={album.image}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                      <div className="absolute bottom-5 left-5 right-5">
                        <p className="text-[10px] tracking-[0.28em] text-white/40">
                          {album.year}
                        </p>

                        <h3
                          className={`mt-3 uppercase leading-[1.25] tracking-[0.18em] ${
                            album.active ? 'text-[19px]' : 'text-[15px]'
                          }`}
                        >
                          {album.title}
                        </h3>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>

              <button
                type="button"
                onClick={nextAlbum}
                className="absolute right-2 z-30 text-4xl text-white/45 transition hover:text-purple-300"
              >
                ›
              </button>

              <div className="absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 gap-3">
                {albums.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveAlbum(index)}
                    className={`h-[2px] transition-all duration-500 ${
                      index === activeAlbum
                        ? 'w-8 bg-purple-500'
                        : 'w-5 bg-white/15 hover:bg-white/30'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="grid border-b border-white/10 xl:grid-cols-[360px_1fr_430px]">
          <div className="min-h-[420px] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentAlbum.title}
                src={currentAlbum.image}
                alt=""
                className="h-full w-full object-cover"
                initial={{ opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-center px-7 py-16 md:px-16">
            <p className="mb-4 text-xs uppercase tracking-[0.35em] text-white/35">
              Teraz odtwarzane
            </p>

            <AnimatePresence mode="wait">
              <motion.h2
                key={currentAlbum.title}
                className="text-2xl uppercase tracking-[0.25em]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                {currentAlbum.title}
              </motion.h2>
            </AnimatePresence>

            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-white/35">
              Velvet Static
            </p>

            <div className="mt-10 w-full max-w-[760px]">
  <button
    type="button"
    disabled={!currentAudio}
    onClick={(event) => {
      const audio = audioRef.current
      if (!audio || !audio.duration) return

      const rect = event.currentTarget.getBoundingClientRect()
      const x = event.clientX - rect.left
      const ratio = Math.max(0, Math.min(1, x / rect.width))

      audio.currentTime = audio.duration * ratio
      setProgress(ratio * 100)
    }}
    className="relative block h-24 w-full overflow-hidden disabled:cursor-not-allowed"
  >
    <div className="absolute inset-0 flex items-center gap-[3px]">
      {waveform.map((height, index) => (
        <div key={index} className="flex h-24 flex-1 items-center justify-center">
          <span className="w-[3px] rounded-full bg-white/35" style={{ height }} />
        </div>
      ))}
    </div>

    <motion.div
      className="absolute inset-y-0 left-0 overflow-hidden"
      animate={{ width: `${progress}%` }}
      transition={{ duration: 0.12, ease: 'linear' }}
    >
      <div className="flex h-24 w-[760px] items-center gap-[3px]">
        {waveform.map((height, index) => (
          <div key={index} className="flex h-24 flex-1 items-center justify-center">
            <span
              className="w-[3px] rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,.55)]"
              style={{ height }}
            />
          </div>
        ))}
      </div>
    </motion.div>
  </button>
</div>

            <div className="mt-8 flex items-center justify-center gap-8 text-white/80">
              <button type="button">⟲</button>

              <button type="button" onClick={prevAlbum}>
                ⏮
              </button>

              <button
                type="button"
                onClick={togglePlay}
                disabled={!currentAudio}
                className={`grid h-16 w-16 place-items-center rounded-full border text-xl shadow-[0_0_30px_rgba(168,85,247,.25)] transition ${
                  currentAudio
                    ? 'border-purple-500/50 bg-purple-500/10 hover:bg-purple-500/20'
                    : 'cursor-not-allowed border-white/10 bg-white/5 text-white/25'
                }`}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>

              <button type="button" onClick={nextAlbum}>
                ⏭
              </button>

              <button type="button">⟳</button>
            </div>

            <a className="mx-auto mt-10 inline-flex w-fit border-b border-purple-500 pb-3 text-xs uppercase tracking-[0.25em] text-white/70">
              Posłuchaj na Spotify →
            </a>
          </div>

          <div className="flex flex-col justify-center px-7 py-16">
            {albums.map((album, index) => (
              <button
                type="button"
                key={album.title}
                onClick={() => setActiveAlbum(index)}
                className={`grid cursor-pointer grid-cols-[52px_1fr_52px] border px-5 py-4 text-left text-xs uppercase tracking-[0.18em] transition duration-300 ${
                  index === activeAlbum
                    ? 'border-purple-500/60 bg-purple-500/10 text-purple-300'
                    : 'border-white/10 text-white/45 hover:text-white/70'
                }`}
              >
                <span>{String(index + 1).padStart(2, '0')}</span>
                <span>{album.title}</span>
                <span>{album.duration}</span>
              </button>
            ))}
          </div>
        </section>

        <section
  id="live"
  className="relative grid overflow-hidden border-b border-white/10 bg-[#020207] xl:grid-cols-[1fr_520px]"
>
  <div className="relative z-10 px-7 py-24 md:px-16 xl:px-24">
    <div className="mb-8 flex items-center gap-5">
      <span className="text-[10px] tracking-[0.35em] text-purple-400">
        03
      </span>
      <span className="h-px w-12 bg-purple-500/30" />
    </div>

    <div className="mb-14 flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
      <h2 className="text-4xl uppercase leading-tight tracking-[0.24em] md:text-5xl">
        Zobacz nas <br />
        <span className="text-purple-400">na żywo.</span>
      </h2>

      <a
        href="#"
        className="w-fit border-b border-purple-500 pb-3 text-[10px] uppercase tracking-[0.28em] text-white/60 transition hover:text-purple-300"
      >
        Wszystkie koncerty →
      </a>
    </div>

    <div className="grid gap-4">
      {shows.map((show, index) => (
        <article
          key={show[2]}
          className={`group relative grid overflow-hidden border px-6 py-6 transition duration-500 md:grid-cols-[120px_1fr_120px] md:items-center ${
            index === 0
              ? 'border-purple-500/50 bg-purple-500/[0.08] shadow-[0_0_45px_rgba(168,85,247,.12)]'
              : 'border-white/10 bg-white/[0.025] hover:border-purple-500/40 hover:bg-purple-500/[0.04]'
          }`}
        >
          <div className="absolute inset-y-0 left-0 w-[3px] bg-purple-500 opacity-0 transition group-hover:opacity-100" />

          <div>
            <div className="text-5xl leading-none tracking-tight">
              {show[0]}
            </div>
            <div className="mt-2 text-[10px] uppercase tracking-[0.35em] text-white/40">
              {show[1]}
            </div>
          </div>

          <div className="mt-6 md:mt-0">
            <h3 className="text-xl uppercase tracking-[0.28em]">
              {show[2]}
            </h3>
            <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/35">
              {show[3]} / doors 20:00 / live 21:30
            </p>
          </div>

          <button className="mt-6 w-fit border border-white/20 px-6 py-3 text-[10px] uppercase tracking-[0.25em] text-white/70 transition hover:border-purple-400 hover:bg-purple-500 hover:text-black md:mt-0">
            Bilety
          </button>
        </article>
      ))}
    </div>
  </div>

  <div className="relative min-h-[620px] overflow-hidden">
    <img
      src={singer}
      alt=""
      className="absolute inset-0 h-full w-full object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-[#020207] via-[#020207]/25 to-transparent" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#020207] via-transparent to-transparent" />

    <div className="absolute bottom-10 left-10 right-10 border border-white/10 bg-black/35 p-6 backdrop-blur-xl">
      <p className="text-[10px] uppercase tracking-[0.35em] text-purple-300">
        Następny koncert
      </p>
      <h3 className="mt-4 text-3xl uppercase tracking-[0.18em]">
        Warszawa
      </h3>
      <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/45">
        14 CZE / Niebo
      </p>
    </div>
  </div>
</section>

        <footer
          id="contact"
          className="relative overflow-hidden px-7 py-20 md:px-16 xl:px-24"
        >
          <img
            src={footerBanner}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/80 to-black" />

          <div className="relative z-10 grid items-center gap-10 xl:grid-cols-[1fr_520px]">
            <div>
              <h2 className="text-3xl uppercase tracking-[0.25em]">
                Zostań na noc.
              </h2>

              <p className="mt-4 max-w-3xl uppercase leading-7 tracking-[0.22em] text-purple-300">
                Nowe utwory. Historie. Koncerty. Bez spamu. Tylko to, co ważne.
              </p>
            </div>

            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Twój e-mail"
                className="w-full border border-white/15 bg-black/45 px-5 py-4 text-xs uppercase tracking-[0.25em] outline-none placeholder:text-white/30 focus:border-purple-400"
              />

              <button className="bg-purple-600 px-8 py-4 text-xs uppercase tracking-[0.25em] transition hover:bg-purple-400 hover:text-black">
                Dołącz
              </button>
            </form>
          </div>

          <div className="relative z-10 mt-16 flex items-center justify-between border-t border-white/10 pt-8 text-[10px] uppercase tracking-[0.25em] text-white/30">
            <span>© 2024 Velvet Static</span>
            <img src={logo} alt="" className="w-14 opacity-40" />
          </div>
        </footer>
      </div>
    </main>
  )
}