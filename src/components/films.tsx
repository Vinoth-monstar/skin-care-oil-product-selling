import { useEffect, useRef } from 'react'
import { Play, X } from 'lucide-react'

export const films = [
  { id: 'blend', name: 'The oil', title: 'Skin Care Oil', subtitle: 'Coconut & almond', word: 'Coconut', duration: '0:30', caption: 'The botanical blend' },
  { id: 'mill', name: 'The mill', title: 'Cold pressed', subtitle: 'A tradition of 80 years', word: 'Heritage', duration: '0:41', caption: 'From the oil mill' },
  { id: 'family', name: 'The ritual', title: 'Daily care', subtitle: 'Across generations', word: 'Ritual', duration: '0:28', caption: 'Three generations' },
] as const

type Film = typeof films[number]

export function FilmPreview({ film, moving }: { film: Film, moving: boolean }) {
  const video = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const el = video.current!
    if (!moving) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        el.pause()
        return
      }
      if (!el.hasAttribute('src')) el.src = `/media/preview-${film.id}.mp4`
      el.play().catch(() => { /* The poster stays visible in low power mode. */ })
    })
    observer.observe(el)
    return () => { observer.disconnect(); el.pause() }
  }, [film,moving])
  return <video muted loop playsInline preload="none" aria-hidden="true" ref={video} poster={`/media/preview-${film.id}.webp`} />
}

export function FilmCollection({ moving, onPlay }: { moving: boolean, onPlay: (index: number) => void }) {
  return (
    <section id="the-ritual" className="films page-container" aria-labelledby="films-title">
      <p className="eyebrow">Our films</p>
      <h2 id="films-title">See the oil <em>in use.</em></h2>
      <div className="film-grid">
        {films.map((film, index) => (
          <button key={film.id} type="button" className="film-card" onClick={() => onPlay(index)} aria-label={`Play ${film.caption}, ${film.duration}`}>
            <span className="film-cover">
              <FilmPreview film={film} moving={moving} />
              <span className="film-play"><Play size={18} fill="currentColor" /></span>
            </span>
            <span className="film-caption">{film.caption} <span>{film.duration}</span></span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function FilmPlayer({ index, close }: { index: number, close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const film = films[index]
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  return (
    <dialog className="cinema" ref={dialog} onCancel={close} aria-label={film.caption}
      onClick={event => { if (event.target === event.currentTarget) close() }}>
      <video key={film.id} controls autoPlay playsInline src={`/media/film-${film.id}.mp4`}
        poster={`/media/preview-${film.id}.webp`} aria-label={film.caption} />
      <button type="button" aria-label="Close film" onClick={close}><X size={21} /></button>
    </dialog>
  )
}
