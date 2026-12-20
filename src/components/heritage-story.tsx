import { useEffect, useRef, useState } from 'react'
import { ArrowDown, Play, RotateCcw } from 'lucide-react'
import { createHeritageSequence } from '@/lib/oil/heritage-sequence'
import { films } from './films'

const chapters = [
  {
    id: 'origins', label: 'The family',
    title: '80', accent: 'years', subtitle: 'at the family mill.',
    text: 'In Pattukkottai, Tamil Nadu, our family’s oil business began with a chekku, a traditional South Indian wooden press.',
  },
  {
    id: 'press', label: 'The chekku',
    title: 'Each turn of', accent: 'the chekku.',
    text: 'The wooden pestle turns slowly, crushing the coconut. A stream of golden oil runs into the vessel below. For generations, this is how our family has pressed its oil.',
  },
  {
    id: 'doctor', label: 'The clinic',
    title: 'Dr. Pradeepa', accent: 'Surendran.',
    text: 'In the same town, Dr. Pradeepa sees patients at her Skin, Hair & Laser Clinic. Her work there helped shape a new use for the coconut oil from our family mill.',
  },
  {
    id: 'bottle', label: 'The oil',
    title: 'Dr. Pradeepa’s', accent: 'Skin Care Oil.',
    text: 'Our cold-pressed coconut oil meets almond, olive, lavender and lemongrass in one blend. Turn the bottle around and you’ll find the seal marking 80 years at our family mill.',
  },
]

function Shot({ id }: { id: string }) {
  return <video className={`heritage-${id}`} muted playsInline preload="none"
    data-src={`/media/story-${id}.mp4`} poster={`/media/story-${id}.webp`} />
}

function Scenery() {
  return (
    <div className="heritage-art" aria-hidden="true">
      <img className="heritage-mill" src="/media/chekku-heritage.webp" alt="" width="1672" height="941" loading="lazy" />
      <img className="heritage-clinic" src="/media/clinic-heritage.webp" alt="" width="1672" height="941" loading="lazy" />
      <Shot id="press" />
      <div className="heritage-portrait">
        <svg className="heritage-halo" viewBox="0 0 400 400" fill="none" stroke="currentColor">
          <circle cx="200" cy="200" r="191" strokeWidth=".5" />
          <circle cx="200" cy="200" r="183" strokeWidth="6" strokeDasharray=".65 6.537" />
          <circle cx="200" cy="200" r="174" strokeWidth=".65" />
          {Array.from({length: 16}, (_, i) =>
            <path key={i} d="M200 4l2.8 5-2.8 5-2.8-5Z" fill="currentColor" stroke="none" transform={`rotate(${22.5*i} 200 200)`} />
          )}
        </svg>
        <div className="heritage-arch"><Shot id="doctor" /></div>
      </div>
      <div className="heritage-reveal"><Shot id="bottle" /></div>
      <canvas />
    </div>
  )
}

export function HeritageStory({ moving, onPlay }: { moving: boolean, onPlay: (index: number) => void }) {
  const section = useRef<HTMLElement>(null)
  const sequence = useRef<ReturnType<typeof createHeritageSequence> | null>(null)
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const story = createHeritageSequence(section.current!, setIndex)
    sequence.current = story
    return () => story.destroy()
  }, [])
  useEffect(() => { sequence.current?.setMotion(moving) }, [moving])

  const last = index === chapters.length - 1
  return (
    <section className="heritage" id="our-story" ref={section} aria-label="Our story, 80 years of family oil milling">
      <div className="heritage-stage">
        <Scenery />
        <div className="heritage-inner">
          <div className="heritage-top">
            <p className="eyebrow">Our story <span /> Pattukkottai, India</p>
            <button className="story-next" type="button" onClick={() => sequence.current?.goTo(last ? 0 : index + 1)}>
              {last ? <><RotateCcw size={15} /> Start again</> : <>{moving ? 'Follow the oil' : 'Next chapter'} <ArrowDown size={15} /></>}
            </button>
          </div>
          {chapters.map((chapter, i) =>
            <div className="heritage-copy" key={chapter.id} data-scene={chapter.id} inert={i !== index}>
              <h2>
                <span>{chapter.title} </span><em>{chapter.accent}</em>
                {chapter.subtitle && <span className="heritage-subtitle">{chapter.subtitle}</span>}
              </h2>
              <p>{chapter.text}</p>
              {chapter.id === 'doctor' &&
                <button type="button" className="heritage-link" onClick={() => onPlay(films.findIndex(f => f.id === 'mill'))}>
                  <Play size={13} fill="currentColor" /> Hear from Dr. Pradeepa
                </button>}
              {chapter.id === 'bottle' &&
                <a className="heritage-link" href="#the-oil">Explore the oil <ArrowDown size={16} /></a>}
            </div>
          )}
          <div className="heritage-track" role="group" aria-label="Family story chapters">
            {chapters.map((scene, i) =>
              <button key={scene.id} type="button" onClick={() => sequence.current?.goTo(i)} aria-pressed={i===index}>
                <span className="heritage-line" aria-hidden="true"><span className="heritage-fill" /></span>
                <span className="heritage-number">0{i+1}</span> {scene.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
