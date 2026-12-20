import { createRenderer } from './renderer'
import { productPhotos } from '../product'

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v))

export function animateOil(
  stage: HTMLElement,
  canvas: HTMLCanvasElement,
  handle: HTMLButtonElement,
  onChange: (chapter: number) => void,
) {
  let gpu: ReturnType<typeof createRenderer> = null
  let active = true, moving = false, disposed = false
  let height = 0, width = 0, scale = 0
  let frame = 0, previous = 0, seconds = 0
  let chapter = 0, requested = 0, transition = 1
  let x = 0, y = 0, vx = 0, vy = 0, turn = 0
  let drag: { id: number, x: number, y: number, last: number } | null = null
  let pointer = 0, lastRipple = -1, index = 0
  const pose = new Float32Array(4)
  const ripples = new Float32Array(16)
  const impact = new Float32Array(3)
  const stop = new AbortController()
  const options = { signal: stop.signal }

  function pulse(px: number, py: number, strength: number) {
    ripples.set([px, py, 0, strength], index)
    index = (index+4)%16
    lastRipple = seconds
  }

  function schedule() {
    if (active && !disposed && !frame) frame = requestAnimationFrame(render)
  }

  function render(now: number) {
    frame = 0
    const dt = Math.min(.04, (now-previous)/1000)
    previous = now
    if (moving) seconds += dt
    if (!moving || !gpu) transition = 1
    else transition = Math.min(1, transition+dt / 1.32)
    if (transition >= .5 && requested !== chapter) {
      chapter = requested
      onChange(chapter)
      if (moving && gpu) {
        y = .31
        vy = -.5
        turn = chapter===1 ? .2 : -.2
      }
    }

    const fill = Math.sin(transition*Math.PI)**2
    if (!drag && moving) {
      // A damped spring models lateral drift and buoyancy separately.
      vx -= (x*30 + vx*5.1)*dt
      vy -= (y*56 + vy*6.3)*dt
      const oldY = y
      x += vx*dt
      y += vy*dt
      if (oldY<0 && y>=0 && vy>.24) {
        const location = width/height/2 + x + vx*.1
        impact.set([location, 0, clamp(vy*1.37,.5,1)])
        pulse(location,.71,Math.min(2.6,vy*3))
      }
    }
    const aspect = width/height
    const lean = clamp(vx*.12 + pointer*.068, -.3, .3)
    turn += (lean-turn)*dt*6
    const roll = [-.15,.125,-.075][chapter] + Math.sin(seconds*1.18)*.058 + turn
    const cx = clamp(aspect*.5+x, scale*.19, aspect-scale*.19)
    const cy = clamp(.717-scale*.5+y+Math.sin(seconds*1.55)*.011, scale*.5+.046,.815)
    pose.set([cx,cy,scale,roll])
    for (let i=2; i<16; i+=4) ripples[i] += dt
    impact[1] += dt
    gpu?.draw(seconds,chapter,fill,pose,turn*1.55+.06*Math.sin(seconds*.86),ripples,impact)
    handle.style.transform = `translate3d(${cx*height}px,${cy*height}px,0) translate(-50%,-50%) rotate(${roll}rad)`
    if (gpu && !stage.dataset.live) stage.dataset.live = 'true'
    if (moving) schedule()
  }

  function resize() {
    width = stage.clientWidth
    height = stage.clientHeight || 1
    scale = width <= 680 ? Math.min(.416, width/height*.99) : Math.min(.56, width/height*.59)
    handle.style.height = scale*height+'px'
    gpu?.resize(width,height)
    schedule()
  }

  function release(e: PointerEvent) {
    if (drag?.id !== e.pointerId) return
    if (e.timeStamp-drag.last>95) vx = vy = 0
    if (Math.abs(y)<.025 && Math.abs(vy)<.1) vy = -1.52
    if (y>.025) impact.set([pose[0],0,.72])
    pulse(pose[0], .705, 1.5)
    drag = null
  }

  handle.addEventListener('pointerdown', e => {
    if (!moving || !e.isPrimary || e.button!==0) return
    handle.setPointerCapture(e.pointerId)
    drag = { id: e.pointerId, x:e.clientX, y:e.clientY, last:e.timeStamp }
    vx = vy = 0
  }, options)
  for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) {
    handle.addEventListener(type,release,options)
  }
  handle.addEventListener('click', e => {
    if (!moving || e.detail!==0) return
    vy = -1.6
    pulse(pose[0],.705,2)
  },options)
  stage.addEventListener('pointermove', e => {
    if (!moving) return
    const px = e.clientX / height
    pointer = clamp(e.clientX/width*2-1,-1,1)
    if (drag && drag.id===e.pointerId) {
      const dx = (e.clientX-drag.x)/height, dy = (e.clientY-drag.y)/height
      const dt = Math.max(.009,(e.timeStamp-drag.last)/1000)
      vx = clamp(vx*.45+.55*dx/dt,-1.85,1.85)
      vy = clamp(vy*.45+.55*dy/dt,-1.7,1.7)
      x = clamp(x+dx, -.5*width/height+scale*.2, .5*width/height-scale*.2)
      y = clamp(y+dy, scale-.68,.245)
      drag = { id:e.pointerId, x:e.clientX, y:e.clientY, last:e.timeStamp }
      if (seconds-lastRipple>.1) pulse(pose[0],.706,.85)
    } else {
      const py = (e.clientY-stage.getBoundingClientRect().top)/height
      if (py>.59 && py<.8 && seconds-lastRipple>.08) pulse(px,py,.8)
    }
  },options)
  stage.addEventListener('pointerleave', () => { pointer = 0 },options)

  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(stage)
  const visibility = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting
    if (active) schedule()
    else if (requested!==chapter) {
      transition = 1
      chapter = requested
      onChange(chapter)
    }
  })
  visibility.observe(stage)
  const photo = new Image(), herbs = new Image()
  // The MonstarX storage redirect is cross-origin. WebGL needs CORS textures.
  photo.crossOrigin = herbs.crossOrigin = 'anonymous'
  photo.src = productPhotos[1].src
  herbs.src = '/media/botanicals.webp'
  function init() {
    if (disposed) return
    gpu = createRenderer(canvas,photo,herbs)
    if (gpu) {
      resize()
      if (moving && seconds<1 && active) { y = .32; vy = -.38 }
    }
  }
  Promise.all([photo.decode(),herbs.decode()]).then(init).catch(error => console.warn('Using the still oil scene',error))
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault()
    gpu = null
    delete stage.dataset.live
  },options)
  canvas.addEventListener('webglcontextrestored', init, options)
  resize()
  return {
    select(next: number) {
      if (requested === next) return
      requested = next
      if (!active || !moving || !gpu) {
        transition = 1
        chapter = next
        onChange(chapter)
      } else if (transition >= .5) {
        transition = 1 - transition
      }
      schedule()
    },
    setMoving(value: boolean) {
      moving = value
      if (!moving) {
        x = y = vx = vy = turn = pointer = 0
        drag = null
        impact.fill(0)
        ripples.fill(0)
      }
      schedule()
    },
    destroy() {
      disposed = true
      cancelAnimationFrame(frame)
      stop.abort()
      visibility.disconnect()
      resizeObserver.disconnect()
      delete stage.dataset.live
      gpu?.dispose()
    },
  }
}
