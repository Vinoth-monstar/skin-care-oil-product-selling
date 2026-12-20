type Context = CanvasRenderingContext2D
type Point = { x: number, y: number }
type Shot = {
  w: number, h: number, mobile: boolean, p: number,
  portraitX: number, portraitH: number, spoutX: number, spoutY: number,
  millHeight: number, streamX: number, streamY: number
}

export const mix = (a: number, b: number, f: number) => a + (b-a) * f
export function ease(from: number, to: number, v: number) {
  const t = Math.max(0, Math.min(1, (v-from)/(to-from)))
  return t*t*(3-2*t)
}

function shine(ctx: Context, x: number, y: number, radius: number) {
  const g = ctx.createRadialGradient(x,y,0,x,y,radius)
  g.addColorStop(0,'#fffde7')
  g.addColorStop(.07,'#ffefaade')
  g.addColorStop(.24,'#ffc13178')
  g.addColorStop(1,'#ff8a0000')
  ctx.fillStyle = g
  ctx.fillRect(x-radius,y-radius,radius*2,radius*2)
}

// The dark refraction band and bright crescent are on opposite sides of a drop.
function bead(ctx: Context, x: number, y: number, r: number, angle = 0, stretch = 1) {
  if (r < .4) return
  ctx.save()
  ctx.translate(x,y)
  ctx.rotate(angle)
  ctx.scale(r, r * stretch)
  const g = ctx.createRadialGradient(.2,.44,.05,0,0,1)
  g.addColorStop(0,'#ffffdf')
  g.addColorStop(.19,'#ffdc61')
  g.addColorStop(.52,'#c36b079e')
  g.addColorStop(.76,'#542300c9')
  g.addColorStop(.9,'#fdb135')
  g.addColorStop(1,'#fff9d5')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0,0,1,0,2*Math.PI)
  ctx.fill()
  ctx.fillStyle = '#ffffed'
  ctx.beginPath()
  ctx.ellipse(-.44,-.55,.115,.29,.75,0,2*Math.PI)
  ctx.fill()
  ctx.restore()
}

function bezier(a: number, b: number, c: number, d: number, t: number) {
  const s = 1 - t
  return s*s*s*a + 3*s*t*(s*b+t*c) + t*t*t*d
}

// From the final visible part of the filmed stream, the camera follows a
// continuous curve past the left edge of the portrait and into the splash.
function trajectory(shot: Shot, t: number): Point {
  const { h, w, mobile, streamX, streamY, portraitH, portraitX, p } = shot
  const arc = Math.max(w * (mobile ? .09 : .45), portraitX - .53 * portraitH)
  const bottom = h * (mobile ? .84 : .78)
  const bend = Math.max(h * .4, streamY + .48*h)
  const x = arc + .035*h*Math.sin(13*p)
  if (t < .5) {
    return {
      x: bezier(streamX, streamX+h*.1, x, x, 2*t),
      y: bezier(streamY, streamY+h*.32, bend-h*.28, bend, 2*t),
    }
  }
  const end = w * (mobile ? .5 : .72)
  const u = (t-.5)*2
  return {
    x: bezier(x, x, end - .02*w, end, u),
    y: bezier(bend, bend + .44*h, bottom - .20*h, bottom + .035*h, u),
  }
}

// Sweep a variable-width cross-section along the path normal. The narrowing
// edges and moving reflections follow the oil even on a reverse scroll.
function pour(ctx: Context, shot: Shot) {
  const { p, h } = shot
  const tail = ease(.535,.739,p)
  const head = .17 + .83 * ease(.306,.734,p)
  if (head <= tail || p < .23) return
  const path = new Path2D()
  const samples: (Point & { dx: number, dy: number, glint: number })[] = []
  const count = 112
  const unit = Math.min(h, 1000)
  for (let i=0; i<=count; i++) {
    const t = mix(tail, head, i/count)
    const {x,y} = trajectory(shot,t)
    const a = trajectory(shot,t-.001)
    const b = trajectory(shot,t+.001)
    const length = Math.hypot(b.y-a.y,b.x-a.x) || 1
    const pulse = Math.sin(t*21-p*96)
    const neck = 1 - .62*ease(head-.08,head,t)
    const radius = unit * (.012 + .008*Math.sin(t*10 - p*23)**2 + .002*pulse
      + .056*(1-ease(0,.22,t))) * neck * ease(tail,tail+.07,t)
    const glint = .2 * pulse + .12 * Math.cos(t*34 - p*54)
    samples.push({ x, y, dx: (b.y-a.y)*radius/length, dy: (a.x-b.x)*radius/length, glint })
    path.lineTo(x,y)
  }
  ctx.save()
  ctx.globalAlpha = ease(.289,.364,p)
  ctx.lineWidth = unit * .02
  ctx.shadowBlur = unit * .05
  ctx.shadowColor = '#ffae1b'
  ctx.strokeStyle = '#ffb32885'
  ctx.stroke(path)
  ctx.shadowBlur = 0

  function band(left: number, right: number, shift: number, color: string) {
    ctx.beginPath()
    for (let i=0; i<=2*count+1; i++) {
      const {x,y,dx,dy,glint} = samples[i<=count ? i : 2*count+1-i]
      const offset = (i<=count ? left : right) + glint*shift
      ctx.lineTo(x+dx*offset,y+dy*offset)
    }
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }
  band(-1,1,0,'#ffde76')
  band(-.95,.94,0,'#763200')
  band(-.85,.81,.16,'#e89313')
  band(-.7,.67,.42,'#ffcc43')
  band(-.56,.3,.77,'#d47808')
  band(-.46,.11,1,'#813900b3')
  band(-.79,-.6,.54,'#ffed9c')
  band(-.76,-.7,.59,'#fffde7')
  band(.28,.6,.94,'#fff2ae')
  band(.43,.55,.97,'#ffffea')
  band(.77,.81,.21,'#fff5be')
  band(-.19,-.12,1.5,'#ffde709c')
  band(-1,-.96,0,'#fffcca')
  const last = samples[count]
  const fall = ease(.625,.728,p)
  const angle = Math.atan2(last.dy,last.dx)
  const radius = unit*(.016+.031*fall)
  ctx.globalAlpha *= 1-ease(.723,.739,p)
  bead(ctx,last.x,last.y,radius,angle,1.26)
  shine(ctx,last.x - .48*radius,last.y - .36*radius,1.85*radius)
  // Detached oil beads on either side of the stream, at different depths.
  for (let i = 1; i <= 18; i++) {
    const t = p*2.4-i*.071
    if (t <= tail || t >= head) continue
    const {x,y} = trajectory(shot,t)
    const k = Math.sin(i*32)
    const r = unit * (.002+.007*k*k)
    bead(ctx,x + k*unit*(.04+.047*Math.sin(i*3.1)),y+unit*.015*k,r,k*.45,1.3)
  }
  // Feather the start into the live-action pour, along the moving join.
  if (shot.streamY > -.16*h) {
    const mask = ctx.createLinearGradient(0,shot.streamY,0,shot.streamY+.16*h)
    mask.addColorStop(0,'transparent')
    mask.addColorStop(1,'black')
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'destination-in'
    ctx.fillStyle = mask
    ctx.fillRect(0,0,shot.w,h)
  }
  ctx.restore()
}

// A crest rises across the lens at impact. The two shots exchange behind
// its deepest point, then the falling surface exposes the label from the top.
function flood(ctx: Context, { w, h, mobile, p }: Shot) {
  if (p <= .697 || p >= .945) return
  const origin = (mobile ? .5 : .72) * w
  const rise = ease(.697,.793,p)
  const fall = ease(.796,.945,p)
  const time = (p-.7)*34
  const level = h * (1.16 - 1.32*(rise-fall))
  const width = Math.min(w,h*2)
  const glint = ctx.createLinearGradient(0,0,w,0)
  glint.addColorStop(0, '#7e3a00')
  glint.addColorStop(.39, '#ac5405')
  glint.addColorStop(.64, '#ffe28c')
  glint.addColorStop(.77, '#fffde0')
  glint.addColorStop(.9, '#db7707')
  glint.addColorStop(1, '#fbbb3b')
  const surface = (x: number, depth: number) => {
    const u = (x-origin)/width
    return level + h * (depth + .075*Math.sin(9*u+time-depth*7)
      + .045*Math.sin(15*u-time*1.5+depth*10) + .009*Math.cos(30*u+time*2)
      - .19*Math.exp(-u*u*30)*(1-rise))
  }
  function swell(depth: number, color: string | CanvasGradient) {
    ctx.beginPath()
    ctx.moveTo(0,h)
    for (let i=0;i<=144;i++) {
      const x = i*w/144
      ctx.lineTo(x,surface(x,depth))
    }
    ctx.lineTo(w,h)
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()
  }
  ctx.save()
  // Keep the left-hand caption legible as the wave crosses the frame.
  ctx.globalAlpha = ease(.697,.716,p) * (1-ease(.899,.945,p))
  swell(-.045,'#e4932333')
  swell(-.024,'#ffce6044')
  swell(-.012,glint)
  swell(-.008,'#743101')
  swell(-.003,'#fff4b9')
  swell(.002,glint)
  swell(.014,'#b45200')
  swell(.02,'#ffda66')
  swell(.023,glint)
  ctx.clip()
  const deep = ctx.createLinearGradient(0,level,0,level+h)
  deep.addColorStop(0,'#ffd37640')
  deep.addColorStop(.18,'#dc7800a1')
  deep.addColorStop(.52,'#963e00e8')
  deep.addColorStop(1,'#341201')
  ctx.fillStyle = deep
  ctx.fillRect(0,0,w,h)
  for (let i=0;i<110;i++) {
    const seed = i * .61803399 % 1
    const r = (.002 + .014 * seed**7)*h
    const x = w * ((i*.737)%1) + Math.sin(time+i)*h*.012
    const y = h * (((i*.453 - time*(.013+.025*seed)) + 1)%1)
    bead(ctx,x,y,r)
  }
  ctx.restore()
}

export function drawFlow(ctx: Context, shot: Shot) {
  const { p,w,h,spoutX,spoutY,millHeight } = shot
  ctx.save()
  if (p < .185) {
    // A thin bright core on the illustrated stream, ending at the brass pot.
    ctx.globalAlpha = 1 - ease(.09,.185,p)
    const x = spoutX - .005*millHeight
    const y = spoutY + .069*millHeight
    const gradient = ctx.createLinearGradient(spoutX-.01*millHeight,0,spoutX+.007*millHeight,0)
    gradient.addColorStop(0,'#b45f0c')
    gradient.addColorStop(.4,'#fffaca')
    gradient.addColorStop(.64,'#f7b122')
    gradient.addColorStop(1,'#ad5712')
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.moveTo(spoutX-.009*millHeight,spoutY)
    ctx.quadraticCurveTo(x,spoutY+.01*millHeight,x-.002*millHeight,y)
    ctx.lineTo(x+.002*millHeight,y)
    ctx.quadraticCurveTo(x,spoutY+.013*millHeight,spoutX+.011*millHeight,spoutY)
    ctx.fill()
    shine(ctx,spoutX-.002*millHeight,spoutY+.014*millHeight,millHeight*.024)
    for (let i=0;i<3;i++) {
      const phase = (i/3 + p*16)%1
      ctx.strokeStyle = `rgba(255,226,132,${1-phase})`
      ctx.beginPath()
      ctx.ellipse(x,y,.061*phase*millHeight,.007*phase*millHeight,0,0,2*Math.PI)
      ctx.stroke()
    }
  }
  ctx.restore()
  pour(ctx,shot)
  flood(ctx,shot)
  // Parallax dust is deterministic too, so the whole shot can be rewound.
  ctx.save()
  ctx.globalCompositeOperation = 'screen'
  for (let i=0; i<58; i++) {
    const seed = i*.61803399%1
    const x = w * (i*37%97)/97 + h*.034*Math.sin(i*7+p*6)
    const y = h * (1 - (seed + p * (.27 + seed*.25))%1)
    ctx.globalAlpha = (.24+.42*Math.sin(29*seed+p*13)**2) * Math.min(1, x/(.44*w))
    shine(ctx,x,y,(.003+.014*seed**3)*h)
  }
  ctx.restore()
}
