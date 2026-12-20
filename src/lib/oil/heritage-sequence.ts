import { drawFlow, ease, mix } from './heritage-flow'

// Scroll positions of the composed shots, and of the cuts between their captions.
const stops = [0, .29, .59, 1]
const cuts = [0, .17, .44, .775, 1]
const clamp = (n: number) => Math.max(0, Math.min(1, n))

// Coalesce seeks while a decoder is busy. Always finish on the most recent frame,
// including when the visitor stops scrolling before the clip has loaded.
function createShot(video: HTMLVideoElement) {
  let frame = 0
  let pending: AbortController | null = null
  let source = ''
  const seek = () => {
    if (video.seeking || !Number.isFinite(video.duration)) return
    const time = frame * Math.max(0, video.duration - 1 / 24)
    if (Math.abs(video.currentTime - time) > 1 / 48) video.currentTime = time
  }
  // The static asset server may ignore Range requests. A local object URL makes
  // these short cuts seekable there too, without re-fetching on each scroll.
  async function buffer(signal: AbortSignal) {
    try {
      const response = await fetch(video.dataset.src!, { signal })
      if (!response.ok) return
      const clip = await response.blob()
      if (signal.aborted) return
      source = URL.createObjectURL(clip)
      video.preload = 'auto'
      video.src = source
    } catch {
      // The still poster remains in place if the network is unavailable.
    }
  }
  video.addEventListener('loadedmetadata', seek)
  video.addEventListener('seeked', seek)
  return {
    video,
    scrub(position: number, load: boolean) {
      frame = position
      if (load && !pending) {
        pending = new AbortController()
        void buffer(pending.signal)
      }
      seek()
    },
    destroy() {
      pending?.abort()
      video.removeEventListener('loadedmetadata', seek)
      video.removeEventListener('seeked', seek)
      if (source) {
        video.removeAttribute('src')
        URL.revokeObjectURL(source)
      }
    },
  }
}

function layer(el: HTMLElement, opacity: number, transform: string) {
  el.style.opacity = String(opacity)
  if (opacity > 0) el.style.transform = transform
}

export function createHeritageSequence(root: HTMLElement, onChapter: (chapter: number) => void) {
  const element = (name: string) => root.querySelector<HTMLElement>('.heritage-' + name)!
  const stage = element('stage')
  const art = element('art')
  const mill = element('mill')
  const clinic = element('clinic')
  const portrait = element('portrait')
  const halo = element('halo')
  const reveal = element('reveal')
  const canvas = art.querySelector('canvas')!
  const ctx = canvas.getContext('2d')
  const [press, doctor, bottle] = Array.from(art.querySelectorAll('video'), createShot)
  const lines = root.querySelectorAll<HTMLElement>('.heritage-fill')

  let w = 0, h = 0, distance = 0, header = 0
  let spoutX = 0, spoutY = 0, coverHeight = 0, pressHeight = 0
  let mobile = false, portraitX = 0, portraitH = 0
  let motion = false, near = false, chapter = 0, frame = 0
  let current = 0, target = 0, previousTime = 0

  function paint(progress: number) {
    const next = cuts.findIndex(edge => edge > progress)
    const active = next < 0 ? stops.length - 1 : next - 1
    if (chapter !== active) {
      chapter = active
      onChapter(active)
    }
    const animated = motion && distance > 0
    const p = animated ? progress : stops[active]
    lines.forEach((line, i) => {
      const start = cuts[i], end = cuts[i + 1]
      line.style.width = 100 * clamp((p - start) / (end - start)) + '%'
    })

    // Push in on the engraved spout, matching the film's pour on the way in.
    const push = ease(0, .23, p)
    const pan = ease(.3, .49, p)
    const zoom = 1 + 1.25 * push
    const x = mix(spoutX, w * (mobile ? .5 : .68), push)
    const y = mix(spoutY, h * .49, push)
    const macro = ease(.11, .215, p)
    const room = ease(.32, .49, p)
    const product = ease(.754, .81, p)
    layer(mill, (1 - .78 * macro) * (1 - room), `translate3d(${x-spoutX}px,${y-spoutY}px,0) scale(${zoom})`)
    layer(clinic, room * (.82 - .65 * product), `translateY(${(1-room)*16}%) scale(${1 + .24 * ease(.4,.81,p)})`)

    // The camera also moves within the clip. Track the oil at 84% of its
    // height as it crosses from 62% to 52% of the frame width.
    const pressTime = ease(.11,.43,p)
    const pressX = (mobile ? .48 : .677) * w - .41 * pressHeight
    const pressY = h * (.79 - 1.07 * pan) - pressHeight * .84
    const streamX = pressX + .8 * pressHeight * mix(.622, .521, pressTime)
    layer(press.video, macro * (1 - ease(.37,.47,p)), `translate3d(${pressX}px,${pressY}px,0)`)
    const arrival = ease(.415, .535, p)
    const lift = ease(.72, .92, p)
    layer(portrait, arrival * (1 - product), `translateY(${(1 - arrival)*34}%) scale(${.89 + .15*ease(.42,.76,p)})`)
    halo.style.transform = `rotate(${p*155}deg)`
    layer(reveal, product, 'none')
    bottle.video.style.transform = `translateY(${(1-lift)*41}%) scale(${.83+.17*lift})`

    const preload = near && animated
    press.scrub(pressTime, preload)
    doctor.scrub(ease(.43,.765,p), preload && p > .16)
    bottle.scrub(ease(.77,.97,p), preload && p > .45)

    if (ctx) {
      ctx.clearRect(0, 0, w, h)
      if (animated) drawFlow(ctx, {
        w, h, mobile, p, portraitX, portraitH,
        spoutX: x, spoutY: y, millHeight: coverHeight * zoom,
        streamX, streamY: pressY + .84 * pressHeight,
      })
    }
  }

  function tick(now: number) {
    frame = 0
    const dt = previousTime ? Math.min(64, now - previousTime) : 16
    previousTime = now
    // A little inertia for mouse wheels. No free-running animation or scroll trap.
    current = mix(current, target, 1 - Math.exp(-dt / 72))
    if (Math.abs(current - target) < .00015) current = target
    paint(current)
    if (current !== target) frame = requestAnimationFrame(tick)
    else previousTime = 0
  }

  function sync(immediate = false) {
    if (distance > 0) target = clamp((header - root.getBoundingClientRect().top) / distance)
    if (immediate || !motion || !near || !distance) {
      cancelAnimationFrame(frame)
      previousTime = frame = 0
      current = target
      paint(current)
    } else if (!frame && current !== target) {
      frame = requestAnimationFrame(tick)
    }
  }

  function resize() {
    w = art.clientWidth
    h = art.clientHeight
    mobile = w <= 700
    distance = root.offsetHeight - stage.offsetHeight
    header = parseFloat(getComputedStyle(root).getPropertyValue('--header-height'))
    // Reconstruct object-fit: cover from the original 1672 x 941 engraving.
    const [ax, ay] = getComputedStyle(mill).objectPosition.split(' ').map(v => parseFloat(v) / 100)
    coverHeight = Math.max(h, w * 941 / 1672)
    spoutX = (.662 - ax) * coverHeight * 1672 / 941 + w * ax
    spoutY = (.723 - ay) * coverHeight + h * ay
    mill.style.transformOrigin = `${spoutX}px ${spoutY}px`
    pressHeight = Math.min(h * 1.34, w * 1.38)
    press.video.style.height = pressHeight + 'px'
    press.video.style.width = pressHeight * .8 + 'px'
    portraitX = portrait.offsetLeft
    portraitH = portrait.offsetHeight
    const ratio = Math.min(2, devicePixelRatio, Math.sqrt(2700000 / (w * h)))
    canvas.width = Math.round(w * ratio)
    canvas.height = Math.round(h * ratio)
    ctx?.setTransform(ratio, 0, 0, ratio, 0, 0)
    sync(true)
  }

  const observer = new ResizeObserver(resize)
  observer.observe(root)
  observer.observe(art)
  const visibility = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting
    sync(true)
  }, { rootMargin: '65% 0px' })
  visibility.observe(root)
  const onScroll = () => { if (near && distance) sync() }
  window.addEventListener('scroll', onScroll, { passive: true })
  resize()

  return {
    goTo(index: number) {
      target = stops[index]
      if (!distance) return sync(true)
      const top = window.scrollY + root.getBoundingClientRect().top - header + target * distance
      window.scrollTo({ top, behavior: motion ? 'smooth' : 'instant' })
    },
    setMotion(enabled: boolean) {
      motion = enabled
      root.dataset.motion = String(enabled)
      sync(true)
    },
    destroy() {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      visibility.disconnect()
      observer.disconnect()
      for (const shot of [press, doctor, bottle]) shot.destroy()
    },
  }
}
