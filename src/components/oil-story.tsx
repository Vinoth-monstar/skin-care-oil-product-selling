import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ChevronLeft, ChevronRight, Hand, Play } from 'lucide-react'
import { animateOil } from '@/lib/oil/motion'
import { silhouette } from '@/lib/oil/renderer'
import { productPhotos } from '@/lib/product'
import { FilmPreview, films } from './films'

type Props = {
  moving: boolean
  reduced: boolean
  onPlay: (index: number) => void
}

export function OilStory({ moving, reduced, onPlay }: Props) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const bottle = useRef<HTMLButtonElement>(null)
  const motion = useRef<ReturnType<typeof animateOil> | null>(null)
  const [chapter, setChapter] = useState(0)
  const film = films[chapter]

  useEffect(() => {
    const animation = animateOil(stage.current!, canvas.current!, bottle.current!, setChapter)
    motion.current = animation
    return () => animation.destroy()
  }, [])
  useEffect(() => { motion.current?.setMoving(moving) }, [moving])
  useEffect(() => {
    if (reduced) return
    const sync = () => {
      const story = section.current!
      const distance = story.offsetHeight - stage.current!.offsetHeight
      if (distance <= 0) return
      const progress = Math.max(0, Math.min(1, -story.getBoundingClientRect().top / distance))
      motion.current?.select(Math.round(progress * (films.length-1)))
    }
    window.addEventListener('scroll',sync,{ passive: true })
    window.addEventListener('resize',sync)
    sync()
    return () => {
      window.removeEventListener('scroll',sync)
      window.removeEventListener('resize',sync)
    }
  }, [reduced])

  function select(index: number) {
    const next = (index + films.length) % films.length
    const story = section.current!
    const distance = story.offsetHeight - stage.current!.offsetHeight
    if (!reduced && distance>0) {
      const top = window.scrollY + story.getBoundingClientRect().top + distance*next/(films.length-1)
      window.scrollTo({ top, behavior: 'instant' })
    }
    motion.current?.select(next)
  }

  return (
    <section id="oil-in-motion" className="oil-story" ref={section} aria-label="Dr. Pradeepa’s Skin Care Oil" data-reduced={reduced}>
      <div className="oil-stage" ref={stage} data-chapter={film.id}>
        <div className="oil-word" aria-hidden="true" key={film.word}>{film.word}</div>
        <div className="oil-fallback" aria-hidden="true" />
        <div className="oil-copy" key={film.id} aria-live="polite">
          <p className="chapter-label"><span>0{chapter+1} / 03</span> {film.caption}</p>
          <h1>{film.title}</h1>
          <p className="oil-subtitle">{film.subtitle}</p>
        </div>

        <button type="button" className="film-teaser" onClick={() => onPlay(chapter)} aria-label={`Watch film, ${film.caption}, ${film.duration}`}>
          <span className="teaser-oval">
            <FilmPreview key={film.id} film={film} moving={moving} />
            <span className="film-play"><Play size={16} fill="currentColor" /></span>
          </span>
          <span className="teaser-caption">Watch film <span>{film.duration}</span></span>
        </button>

        <canvas ref={canvas} className="oil-canvas" aria-hidden="true" />
        <button className="floating-bottle" type="button" disabled={!moving} ref={bottle} aria-label="Lift and release the Skin Care Oil bottle">
          <svg aria-hidden="true" viewBox="786 147 476 1784">
            <defs><clipPath id="bottle-outline"><path d={silhouette} /></clipPath></defs>
            <image href={productPhotos[1].src} width="2048" height="2048" clipPath="url(#bottle-outline)" />
          </svg>
        </button>

        <div className="oil-footer">
          <div className="bottle-note">
            <a className="story-jump" href="#our-story">80 years of oil making <ArrowDownRight size={16} /></a>
            {moving && <span><Hand size={15} strokeWidth={1.6} /> Drag the bottle</span>}
          </div>
          <div className="chapter-controls" role="group" aria-label="Choose a chapter">
            <button className="chapter-arrow" type="button" onClick={() => select(chapter-1)} aria-label="Previous chapter"><ChevronLeft size={18} /></button>
            {films.map((item,index) => (
              <button className="chapter-option" type="button" key={item.id} onClick={() => select(index)} aria-pressed={index===chapter}>
                <img src={`/media/preview-${item.id}.webp`} width="52" height="52" alt="" />
                {item.name}
              </button>
            ))}
            <button className="chapter-arrow" type="button" onClick={() => select(chapter+1)} aria-label="Next chapter"><ChevronRight size={18} /></button>
          </div>
          <a className="product-jump" href="#the-oil">Product details <ArrowDown size={17} /></a>
        </div>
      </div>
    </section>
  )
}
