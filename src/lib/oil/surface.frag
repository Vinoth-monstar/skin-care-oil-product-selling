precision highp float;

uniform vec2 size;
uniform float time;
uniform float flood;
uniform vec3 tint;
uniform vec4 bottle; // centre, height, roll, in viewport-height units
uniform float yaw;
uniform vec3 impact; // x, elapsed seconds, impact speed
uniform vec4 pulses[4]; // centre, age and strength
uniform sampler2D labelMap;
uniform sampler2D plants;
uniform sampler2D grain;

const float line = .765;
const float horizon = .60;
const vec3 ivory = vec3(1.,.991,.935);

mat2 unroll(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c,-s,s,c);
}

float alpha = 0.;
vec3 over(vec3 base, vec4 object) {
  float outAlpha = alpha + object.a * (1.-alpha);
  vec3 rgb = mix(base*alpha, object.rgb, object.a);
  alpha = outAlpha;
  return rgb / max(.0001,outAlpha);
}

vec4 product(vec2 p) {
  vec2 uv = unroll(bottle.w) * (p-bottle.xy) / bottle.z + .5;
  if (abs(uv.x-.5) > .134 || uv.y < 0. || uv.y > 1.) return vec4(0.);
  // Orthographic view of the cylindrical label. Roll moves the entire bottle,
  // yaw moves the print around the axis, keeping the side highlights in place.
  float x = clamp((uv.x-.5)*7.55,-1.,1.);
  float z = sqrt(max(0.,1.-x*x));
  float turn = smoothstep(.387,.407,uv.y)*(1.-smoothstep(.946,.96,uv.y));
  uv.x += .131 * turn * (x*(cos(yaw)-1.) - z*sin(yaw)) * smoothstep(0.,.46,z);
  vec4 photo = texture2D(labelMap, uv);
  float gleam = max(0., 1.-abs(x+.61-yaw*.55)*6.);
  photo.rgb *= .83+.19*z;
  photo.rgb += .085*gleam*gleam;
  return photo;
}

// Reflections bend with the changing slopes of the near and far waves.
float noise(vec2 p) {
  return texture2D(grain, p / 128.).r - .5;
}

vec2 slope(vec2 uv) {
  vec2 t = time * vec2(.47,-.32);
  float a = noise(uv*7.5+t), b = noise(uv*12.-t.yx);
  float c = noise(uv*27.+vec2(a,b)+t*1.6);
  float d = noise(uv*49.-t+vec2(c,b));
  return vec2(a+b*.51+c*.26, b+c*.65+d*.37);
}

float swell(vec2 p) {
  float y = 0.;
  for (int i=0;i<4;i++) {
    vec4 r = pulses[i];
    float d = length((p-r.xy)*vec2(1.,3.4)) - r.z*.39;
    y += r.w*sin(99.*d)*exp(-abs(d)*21.-r.z*2.);
  }
  return y;
}

float oval(vec2 v, vec2 width) {
  v /= width;
  return exp(-dot(v,v));
}

vec3 ingredient(vec3 base, vec2 p, vec2 tile, vec2 centre, float width, float angle, vec2 wave) {
  // The wake pushes each botanical away from the landing point.
  float offset = centre.x - impact.x;
  float age = max(0.,impact.y-abs(offset)*.71);
  float push = impact.z * sin(age*4.) * exp(-age*2.65-abs(offset));
  centre += vec2(sign(offset)*.077,-.035)*push;
  angle += sign(offset)*push*.38;
  vec2 q = p - centre;
  if (abs(q.x)>width*.8 || abs(q.y)>width*.82) return base;
  float water = width*.30 + wave.y*.004;
  bool mirror = q.y > water;
  base *= 1.-.35*oval(q-vec2(.04*width,water),width*vec2(.42,.09));
  if (mirror) q = vec2(q.x, water-(q.y-water)*1.85)+wave*.022;
  vec2 uv = unroll(angle)*q/width+.5;
  if (max(abs(uv.x-.5),abs(uv.y-.5)) > .493) return base;
  vec4 item = texture2D(plants, (uv+tile)*.5);
  if (mirror) item.a *= .42*(1.-smoothstep(.0,.27,(p.y-centre.y-water)/width));
  return over(base,item);
}

// Fine suspended air bubbles seen through the oil below the meniscus.
float bubbles(vec2 p, float scale) {
  vec2 grid = p*scale;
  grid.y += time*.34;
  vec2 cell = floor(grid);
  float seed = noise(cell+.5)+.5;
  vec2 q = fract(grid)-.5+.27*sin(seed*vec2(81.,53.));
  float r = .038+.12*seed*seed;
  float d = length(q)/r;
  float rim = smoothstep(.59,.92,d)*(1.-smoothstep(.92,1.18,d));
  return step(.61,seed)*(rim*(.12-.26*q.y/r)+.49*oval(q/r+vec2(.32,.55),vec2(.28)));
}

// Ballistic spray. All drops share the same gravity and return to the surface.
vec3 splash(vec3 base, vec2 p) {
  float t = impact.y;
  if (impact.z==0. || t>.84 || abs(p.x-impact.x)>.62 || p.y<.27 || p.y>.727) return base;
  for (int i=0; i<16; i++) {
    float k = float(i);
    float seed = fract(k*.61803+.35);
    float side = mod(k,2.)*2.-1.;
    float speed = (1.25+.84*seed)*impact.z;
    float rise = (speed-2.63*t)*t;
    vec2 centre = vec2(impact.x + side*(bottle.z*.103+t*(.18+.53*fract(k*.413))), .703-rise);
    float radius = .003+.007*fract(k*.726);
    vec2 v = (p-centre)/radius;
    v.y /= 1.+.53*abs(speed-5.26*t);
    float d = length(v);
    if (rise>0. && d<1.) {
      float shine = oval(v+vec2(.36,.48),vec2(.3));
      vec3 bead = mix(tint*.72,ivory,.53+.23*v.y-.29*d) + vec3(shine+.27*smoothstep(.60,.93,d));
      base = over(base,vec4(bead,1.-smoothstep(.79,1.,d)));
    }
  }
  return base;
}

void main() {
  float aspect = size.x/size.y;
  vec2 p = vec2(gl_FragCoord.x, size.y-gl_FragCoord.y)/size.y;
  float speed = time*.82;
  float x = p.x;
  float lift = flood*.99;
  float surge = sin(flood*3.14159);
  float edge = line-lift + (.007+surge*.072)*sin(x*6.+speed*1.7)
             + (.004+surge*.054)*sin(x*11.-speed*1.9) + .002*sin(x*27.+speed*2.);
  float back = horizon-lift+.008*sin(4.*x+speed)+.004*cos(13.*x-speed);
  float surface = smoothstep(back-.024,back+.024,p.y);
  alpha = surface;
  vec3 color = vec3(0.);
  vec2 wave = vec2(0.);
  float spec = 0.;
  float depth = p.y - edge;
  if (surface>0.) {
    // Project a sloping plane into the viewport, compressing waves at the horizon.
    float plane = max(.16, (p.y-back+.12)*3.8);
    vec2 uv = vec2((p.x-aspect*.5)/plane, -1.1/plane);
    wave = slope(uv);
    float wake = swell(p);
    wave.y += wake;
    depth += wake*.012;
    float light = .5+.5*sin(uv.y*31.+wave.x*5.+wave.y*3.+speed);
    spec = pow(max(0., 1.-abs(wave.y+.14+wave.x*.46)),12.);
    float gloss = .40 + wave.x*.13 + wave.y*.22 + light*.12 + spec*.32;
    color = mix(tint,ivory,gloss);
    color = mix(ivory, color, .47+.53*smoothstep(back,edge,p.y));
    color += .18*pow(light,12.)*spec;
    depth -= wave.x*.003;
  }
  float bob = sin(speed*1.8);
  float factor = min(1.,aspect*.86);
  float drift = .021*factor;
  // Floating ingredients at different depths. Front objects drift faster.
  vec2 left = vec2(.153*aspect+drift*sin(speed),.621+.006*bob);
  vec2 right = vec2(.804*aspect+drift*cos(speed),.627+.004*sin(speed*1.4));
  color = ingredient(color,p,vec2(0.,0.),left,.22*factor,.24+.085*bob,wave);
  color = ingredient(color,p,vec2(1.,0.),right,.21*factor,.45+.16*cos(speed),wave);
  color = ingredient(color,p,vec2(0.,1.),vec2(.322*aspect+drift*cos(speed),.69-.006*bob),.081*factor,.91+.19*bob,wave);
  color = ingredient(color,p,vec2(0.,1.),vec2(.94*aspect+drift*sin(speed),.706+.006*bob),.091*factor,.28-.17*bob,wave);
  color = ingredient(color,p,vec2(1.,1.),vec2(mix(.734,.664,factor)*aspect-drift*sin(speed),.697-.005*bob),.151*factor,.64+.085*bob,wave);
  vec4 obj = product(p);
  // The bottle's contact point follows its centre of buoyancy as it rolls.
  float baseX = bottle.x - bottle.z*.47*sin(bottle.w);
  float wet = .708 + wave.y*.008 + .002*sin(x*64.+speed);
  if (p.y > .56) {
    vec2 delta = p - vec2(baseX,.706);
    color *= 1. - .25*oval(delta,vec2(.27,.039)*bottle.z)
                  - .105*oval(delta-vec2(.095,0.),vec2(.27,.042));
    float ring = length(delta*vec2(1.,4.));
    color += vec3(.11)*sin(ring*106.-time*2.+wave.x*1.8)*exp(-ring*7.);
    if (p.y>wet) {
      vec2 reflected = vec2(p.x, 2.*wet-p.y)+wave*vec2(.043,.017);
      vec4 mirror = product(reflected);
      color = mix(color, mirror.rgb, mirror.a*.58*(1.-smoothstep(.707,.949,p.y)));
      obj.a *= .28;
    }
  }
  color = over(color,obj);
  color = splash(color,p);
  if (depth>0.) {
    float dist = smoothstep(0.,.27,depth);
    vec3 under = tint*(1.06-.20*dist) + vec3(.11,.065,.023)*sin(7.*x+wave.x+speed*.35);
    under += (.08*wave.y+.03*wave.x) + (1.-dist)*.1;
    under += .73*bubbles(p,14.)+.35*bubbles(p,27.);
    color = mix(color,under,min(1.,.67+.31*dist+.33*flood));
  }
  color += vec3(.39,.34,.22)*exp(-abs(depth)*640.);
  color -= vec3(.10,.105,.08)*exp(-abs(depth-.0038)*370.);
  color += vec3(.08)*spec*exp(-abs(depth)*85.);
  gl_FragColor = vec4(color,alpha);
}
