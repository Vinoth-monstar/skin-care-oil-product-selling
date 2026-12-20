import surface from './surface.frag?raw'

// Project the supplied square studio photo onto the bottle. These coordinates
// are in the original 2048px photograph, including the transparent pump cap.
export const silhouette = `M935 164 Q940 148 1024 148 Q1107 148 1115 164 L1122 395 L1124 410
  Q1140 411 1140 426 L1144 576 L1102 579 L1102 622 C1105 649 1259 667 1259 825
  L1259 1815 Q1259 1927 1135 1927 Q1024 1935 913 1927 Q789 1926 789 1815 L789 825
  C789 667 943 649 946 622 L946 579 L905 576 L909 426 Q909 411 925 410 L927 395 Z`

const vertex = 'attribute vec2 position; void main(){gl_Position=vec4(position,0.,1.);}'
const palette = [[.95,.674,.18], [.69,.745,.32], [.95,.558,.35]]

export function createRenderer(canvas: HTMLCanvasElement, photo: HTMLImageElement, herbs: HTMLImageElement) {
  const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false, depth: false })
  if (!gl) return null

  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, surface]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const errors = gl.getAttachedShaders(program)?.map(shader => gl.getShaderInfoLog(shader))
    gl.deleteProgram(program)
    throw new Error('Oil surface failed to link: ' + errors?.join(' '))
  }
  gl.useProgram(program)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)

  const texture = document.createElement('canvas')
  texture.width = texture.height = 1024
  const ctx = texture.getContext('2d')!
  ctx.scale(1024/1784, 1024/1784)
  ctx.translate(-132,-147)
  ctx.clip(new Path2D(silhouette))
  ctx.drawImage(photo, 0, 0, 2048, 2048)

  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const textures: WebGLTexture[] = []
  const upload = (name: string, source?: HTMLCanvasElement | HTMLImageElement) => {
    const unit = textures.length
    const map = gl.createTexture()!
    textures.push(map)
    gl.activeTexture(gl.TEXTURE0 + unit)
    gl.bindTexture(gl.TEXTURE_2D, map)
    if (source) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source)
    } else {
      const grain = new Uint8Array(128*128)
      crypto.getRandomValues(grain)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 128, 128, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain)
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    const wrap = source ? gl.CLAMP_TO_EDGE : gl.REPEAT
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap)
    gl.uniform1i(uniform(name), unit)
  }
  upload('labelMap', texture)
  upload('plants', herbs)
  upload('grain')
  const size = uniform('size'), bottle = uniform('bottle'), yaw = uniform('yaw')
  const hit = uniform('impact')
  const hue = new Float32Array(palette[0])
  const flood = uniform('flood'), tint = uniform('tint'), time = uniform('time'), pulses = uniform('pulses[0]')
  return {
    resize(width: number, height: number) {
      const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1_900_000 / (width * height)))
      canvas.width = Math.round(width * ratio)
      canvas.height = Math.round(height * ratio)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(size, canvas.width, canvas.height)
    },
    draw(seconds: number, chapter: number, fill: number, pose: Float32Array, turn: number, ripples: Float32Array, impact: Float32Array) {
      // Mix the two colours under the crest of the flood.
      const blend = fill > .7 ? .22 : 1
      for (let i = 0; i < 3; i++) hue[i] += (palette[chapter][i] - hue[i]) * blend
      gl.uniform3fv(tint, hue)
      gl.uniform1f(time, seconds)
      gl.uniform1f(flood, fill)
      gl.uniform4fv(bottle, pose)
      gl.uniform1f(yaw, turn)
      gl.uniform4fv(pulses, ripples)
      gl.uniform3fv(hit, impact)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      textures.forEach(map => gl.deleteTexture(map))
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
    },
  }
}
