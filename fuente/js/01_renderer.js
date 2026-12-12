/* =====================================================================
   RENDERIZADOR WebGL (sin dependencias) + selección por color (picking)
   ===================================================================== */
const VS = `
attribute vec3 aP; attribute vec3 aN; attribute vec2 aT; attribute float aAO;
uniform mat4 uVP;
varying vec3 vP; varying vec3 vN; varying vec2 vT; varying float vAO;
void main(){ vP=aP; vN=aN; vT=aT; vAO=aAO; gl_Position=uVP*vec4(aP,1.0); }`;

/* Sombreador de tejidos: textura procedural (ruido, células, fibras),
   relieve por derivadas, oclusión precalculada, 3 luces de estudio y
   mapeo de tonos ACES. Materiales: ver MAT en 16_ao.js */
const FS_BODY = `
varying vec3 vP; varying vec3 vN; varying vec2 vT; varying float vAO;
uniform vec3 uC; uniform float uA; uniform vec3 uEye; uniform float uSel; uniform float uPulse; uniform vec3 uSelC;
uniform float uStripe; uniform float uGhost; uniform vec4 uClip; uniform float uClipOn; uniform float uDim;
uniform sampler2D uTex; uniform float uMat; uniform vec3 uL1; uniform vec3 uL2; uniform vec3 uL3;
uniform float uAOk; uniform float uBump; uniform float uExp;

vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
vec4 tri(vec3 p, vec3 w, float s){
  return texture2D(uTex,p.zy*s)*w.x + texture2D(uTex,p.xz*s)*w.y + texture2D(uTex,p.xy*s)*w.z;
}
#ifdef DERIV
vec3 bump(vec3 N, float h){
  vec3 dpx=dFdx(vP), dpy=dFdy(vP);
  float dhx=dFdx(h), dhy=dFdy(h);
  vec3 r1=cross(dpy,N), r2=cross(N,dpx);
  float det=dot(dpx,r1);
  vec3 g=sign(det)*(dhx*r1+dhy*r2);
  /* limitar la inclinación (~25°) para evitar craquelado en estructuras finas */
  float lim=0.45*abs(det), gl=length(g);
  if(gl>lim) g*=lim/gl;
  vec3 n=abs(det)*N-g;
  float l=length(n);
  return l>1e-8 ? n/l : N;
}
#else
vec3 bump(vec3 N, float h){ return N; }
#endif

void main(){
  if(uClipOn>0.5 && dot(vec4(vP,1.0),uClip)>0.0) discard;
  vec3 N=normalize(vN); vec3 V=normalize(uEye-vP);
  float ndv=dot(N,V); if(ndv<0.0){N=-N; ndv=-ndv;}
  if(uGhost>1.5){
    float r=pow(1.0-ndv,1.6);
    gl_FragColor=vec4(vec3(0.10,0.95,1.0)*(0.75+0.5*r),(0.14+0.75*r)*uA); return;
  }
  if(uGhost>0.5){
    float r=pow(1.0-ndv,2.2);
    gl_FragColor=vec4(uC*(0.6+0.6*r), (0.03+0.9*r)*uA); return;
  }
  if(uExp<0.0){ gl_FragColor=vec4(vec3(vAO),1.0); return; }
  vec3 w=abs(N); w*=w; w*=w; w/=(w.x+w.y+w.z);
  vec3 base=uC*uC;
  float h=0.0, rough=0.5, specK=0.5, wrapK=0.2, sssK=0.0, ao=mix(1.0,vAO,uAOk);
  float m=uMat;
  if(m<0.5){            /* hueso: poros, vetas y amarilleo en los recovecos */
    vec4 t=tri(vP,w,0.2); vec4 t2=tri(vP,w,0.06);
    float pore=1.0-smoothstep(0.0,0.2,t.g);
    base*=0.84+0.26*t2.r-0.018*pore+0.06*(t.r-0.5);
    base=mix(base,base*vec3(1.0,0.86,0.66),clamp(0.55*(1.0-ao)+0.35*t2.b,0.0,1.0));
    h=-pore*0.0015+t.r*0.016+t2.r*0.05;
    rough=0.6; specK=0.28; wrapK=0.12;
  } else if(m<1.5){     /* músculo: fascículos a lo largo del vientre, aspecto húmedo */
    float f=texture2D(uTex,vec2(vT.y*uStripe*0.085,vT.x*0.55)).b;
    float f2=texture2D(uTex,vec2(vT.y*uStripe*0.27,vT.x*1.3)).b;
    vec4 t2=tri(vP,w,0.06);
    base*=0.48+0.52*f+0.16*f2;
    base*=0.84+0.3*t2.r;
    base=mix(base,vec3(dot(base,vec3(0.3,0.59,0.11))),0.12);
    h=f*0.04+f2*0.008;
    rough=0.42; specK=0.42; wrapK=0.3; sssK=0.8;
  } else if(m<2.5){     /* tendón / ligamento: colágeno nacarado */
    float f=texture2D(uTex,vec2(vT.y*0.8,vT.x*0.4)).b;
    base*=0.82+0.26*f; base*=vec3(0.98,1.0,1.04);
    h=f*0.016; rough=0.3; specK=0.6; wrapK=0.3;
  } else if(m<3.5){     /* nervio: fascículos amarillentos */
    float f=texture2D(uTex,vec2(vT.y*0.35,vT.x*0.3)).b;
    base*=0.82+0.26*f; h=f*0.012; rough=0.32; specK=0.55; wrapK=0.4; sssK=0.5;
  } else if(m<5.5){     /* arteria / vena: pared lisa y brillante */
    vec4 t2=tri(vP,w,0.15);
    base*=0.86+0.22*t2.r; h=t2.r*0.012; rough=0.18; specK=0.95; wrapK=0.35; sssK=0.6;
  } else if(m<6.5){     /* víscera: superficie lobulillar húmeda */
    vec4 t=tri(vP,w,0.22); vec4 t2=tri(vP,w,0.06);
    base*=0.8+0.3*t2.r; base*=0.9+0.14*t.g;
    h=t.g*0.008+t2.r*0.03; rough=0.3; specK=0.5; wrapK=0.45; sssK=0.8;
  } else if(m<7.5){     /* cartílago / disco */
    vec4 t=tri(vP,w,0.25); base*=0.9+0.15*t.r; h=t.r*0.012; rough=0.2; specK=0.85; wrapK=0.45; sssK=0.4;
  } else if(m<8.5){     /* esmalte dental */
    vec4 t=tri(vP,w,0.5); base*=0.95+0.06*t.r; rough=0.1; specK=1.1; wrapK=0.25;
  } else if(m<9.5){     /* encéfalo y médula: pía con vasos en los surcos */
    vec4 t=tri(vP,w,0.16); vec4 t2=tri(vP,w,0.6);
    base*=0.86+0.2*t.r+0.06*t2.r; h=t.r*0.02;
    base=mix(base,base*vec3(0.86,0.5,0.46),clamp(1.15*(1.0-ao),0.0,0.75));
    rough=0.3; specK=0.55; wrapK=0.4; sssK=0.8;
  } else if(m<10.5){    /* pulmón: alvéolos */
    vec4 t=tri(vP,w,0.55); vec4 t2=tri(vP,w,0.08);
    base*=0.74+0.34*t.g; base*=0.88+0.22*t2.r; h=t.g*0.035+t2.a*0.02; rough=0.48; specK=0.35; wrapK=0.6; sssK=1.0;
  } else if(m<11.5){    /* corazón: miocardio */
    vec4 t2=tri(vP,w,0.1); vec4 t3=tri(vP,w,0.3);
    base*=0.62+0.42*t2.r+0.08*t3.g; base=mix(base,vec3(dot(base,vec3(0.3,0.59,0.11))),0.18); h=t2.r*0.03; rough=0.3; specK=0.45; wrapK=0.4; sssK=0.7;
  } else {              /* globo ocular */
    rough=0.08; specK=1.3; wrapK=0.3;
  }
  N=bump(N,h*uBump);
  float n1=dot(N,uL1), n2=dot(N,uL2);
  float d1=max((n1+wrapK)/(1.0+wrapK),0.0), d2=max((n2+wrapK)/(1.0+wrapK),0.0);
  float hemi=0.5+0.5*N.y;
  vec3 amb=mix(vec3(0.06,0.055,0.07),vec3(0.20,0.22,0.27),hemi);
  vec3 col=base*(amb*ao + vec3(1.0,0.95,0.88)*1.3*d1*(0.2+0.8*ao) + vec3(0.42,0.52,0.75)*0.32*d2*ao);
  /* dispersión subsuperficial aproximada: luz rojiza en la zona de transición */
  col+=sssK*base*vec3(0.9,0.22,0.12)*pow(1.0-abs(n1),3.0)*0.35*ao;
  float shin=exp2(10.0*(1.0-rough)+1.0);
  vec3 H=normalize(uL1+V);
  float fres=0.04+0.96*pow(1.0-ndv,5.0);
  float sp=pow(max(dot(N,H),0.0),shin)*(shin+8.0)*0.004;
  col+=vec3(1.0,0.96,0.9)*sp*specK*(0.3+0.7*ao)*step(0.0,n1);
  vec3 H2=normalize(uL2+V);
  col+=vec3(0.5,0.6,0.8)*pow(max(dot(N,H2),0.0),shin)*(shin+8.0)*0.0012*specK*ao;
  /* contraluz azulado y reflejo ambiental en bordes */
  float rim=pow(1.0-ndv,2.5)*clamp(dot(N,uL3)*0.6+0.4,0.0,1.0);
  col+=vec3(0.30,0.48,0.80)*rim*0.55*ao + vec3(0.22,0.27,0.36)*fres*specK*0.6*ao;
  col=sqrt(aces(col*uExp));
  if(uSel>0.0){ col=mix(col,uSelC,0.30+0.28*uPulse); }
  col*=uDim;
  gl_FragColor=vec4(col,uA);
}`;

/* Fondo: degradado con viñeta, dibujado como triángulo a pantalla completa */
const VS_BG = `
attribute vec2 aQ; varying vec2 vQ;
void main(){ vQ=aQ; gl_Position=vec4(aQ,0.999,1.0); }`;
const FS_BG = `
precision mediump float;
varying vec2 vQ; uniform vec2 uAsp; uniform vec3 uTop; uniform vec3 uBot; uniform vec3 uGlow; uniform float uVig;
void main(){
  vec2 q=vQ*uAsp;
  float r=length(q-vec2(0.0,0.12));
  vec3 c=mix(uBot,uTop,smoothstep(-1.1,1.0,vQ.y));
  c+=uGlow*(1.0-smoothstep(0.0,1.25,r));
  c*=1.0-uVig*smoothstep(0.7,1.7,r);
  gl_FragColor=vec4(c,1.0);
}`;
/* Suelo: plataforma circular tenue con sombra de contacto bajo los pies */
const VS_FLOOR = `
attribute vec2 aQ; uniform mat4 uVP; varying vec2 vW;
void main(){ vW=aQ*70.0; gl_Position=uVP*vec4(vW.x,-0.05,vW.y,1.0); }`;
const FS_FLOOR = `
precision mediump float;
varying vec2 vW; uniform vec3 uDiscC; uniform vec3 uRingC; uniform vec3 uShC;
void main(){
  float r=length(vW);
  float disc=(1.0-smoothstep(10.0,52.0,r))*0.22;
  float ring=exp(-pow((r-40.0)/0.55,2.0))*0.30+exp(-pow((r-43.5)/0.3,2.0))*0.12;
  vec2 f1=(vW-vec2(8.6,2.6))/vec2(4.6,11.0), f2=(vW-vec2(-8.6,2.6))/vec2(4.6,11.0);
  float sh=max(exp(-dot(f1,f1)*1.6),exp(-dot(f2,f2)*1.6));
  float body=exp(-pow(length(vW/vec2(26.0,16.0)),2.0)*1.4);
  vec3 c=uDiscC*disc+uRingC*ring;
  float a=clamp(disc+ring,0.0,1.0);
  float dark=clamp(sh*0.75+body*0.35,0.0,0.9);
  c=mix(c,uShC,dark); a=max(a,dark*0.85);
  gl_FragColor=vec4(c,a);
}`;

/* Textura de tejidos 256×256 (RGBA, repetible), generada al iniciar:
   R ruido fBm · G células de Worley (F1) · B fibras alargadas en V · A bordes de célula (F2−F1) */
function genTissueTex() {
  const S = 256, out = new Uint8Array(S * S * 4);
  let seed = 1234567;
  const rnd = () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const lattice = (px, py) => { const g = new Float32Array(px * py); for (let i = 0; i < g.length; i++) g[i] = rnd(); return g; };
  const sm = (t) => t * t * (3 - 2 * t);
  const vn = (g, px, py, x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = sm(x - xi), fy = sm(y - yi);
    const x0 = ((xi % px) + px) % px, x1 = (x0 + 1) % px, y0 = ((yi % py) + py) % py, y1 = (y0 + 1) % py;
    const a = g[y0 * px + x0], b = g[y0 * px + x1], c = g[y1 * px + x0], d = g[y1 * px + x1];
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  const oct = [4, 8, 16, 32, 64].map((p) => ({ p, g: lattice(p, p) }));
  const fib = [[48, 3], [96, 6], [192, 4]].map(([px, py]) => ({ px, py, g: lattice(px, py) }));
  const warp = lattice(8, 8);
  const CN = 16, CS = S / CN, cell = [];
  for (let i = 0; i < CN * CN; i++) cell.push([rnd(), rnd()]);
  const R = new Float32Array(S * S), Bf = new Float32Array(S * S);
  let rMin = 9, rMax = -9, bMin = 9, bMax = -9;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = y * S + x;
    let v = 0, amp = 0.5;
    for (const o of oct) { v += amp * vn(o.g, o.p, o.p, (x * o.p) / S, (y * o.p) / S); amp *= 0.55; }
    R[k] = v; rMin = Math.min(rMin, v); rMax = Math.max(rMax, v);
    const wx = (vn(warp, 8, 8, (x * 8) / S, (y * 8) / S) - 0.5) * 1.6;
    let f = 0; amp = 0.6;
    for (const o of fib) { f += amp * vn(o.g, o.px, o.py, (x * o.px) / S + wx, (y * o.py) / S); amp *= 0.5; }
    Bf[k] = f; bMin = Math.min(bMin, f); bMax = Math.max(bMax, f);
    // Worley periódico
    const cx = Math.floor(x / CS), cy = Math.floor(y / CS);
    let F1 = 9, F2 = 9;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const ix = (((cx + dx) % CN) + CN) % CN, iy = (((cy + dy) % CN) + CN) % CN;
      const c = cell[iy * CN + ix];
      const fx = (cx + dx + c[0]) * CS, fy = (cy + dy + c[1]) * CS;
      const d = Math.hypot(fx - x, fy - y) / CS;
      if (d < F1) { F2 = F1; F1 = d; } else if (d < F2) F2 = d;
    }
    out[k * 4 + 1] = Math.round(clamp(F1 / 1.1, 0, 1) * 255);
    out[k * 4 + 3] = Math.round(clamp((F2 - F1) / 0.7, 0, 1) * 255);
  }
  for (let k = 0; k < S * S; k++) {
    out[k * 4] = Math.round(((R[k] - rMin) / (rMax - rMin)) * 255);
    const b = (Bf[k] - bMin) / (bMax - bMin);
    out[k * 4 + 2] = Math.round(sm(clamp((b - 0.15) / 0.7, 0, 1)) * 255);
  }
  return { S, data: out };
}

const FS_PICK = `
precision mediump float;
varying vec3 vP; varying vec3 vN; varying vec2 vT; varying float vAO;
uniform vec3 uPick; uniform vec4 uClip; uniform float uClipOn;
void main(){
  if(uClipOn>0.5 && dot(vec4(vP,1.0),uClip)>0.0) discard;
  gl_FragColor=vec4(uPick,1.0);
}`;

class Renderer {
  constructor(canvas) {
    this.cv = canvas;
    const opts = { antialias: true, alpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance' };
    const gl = canvas.getContext('webgl', opts) || canvas.getContext('experimental-webgl', opts);
    if (!gl) throw new Error('Tu navegador no soporta WebGL');
    this.gl = gl;
    this.uintExt = gl.getExtension('OES_element_index_uint');
    const deriv = gl.getExtension('OES_standard_derivatives');
    const hp = (() => { try { const f = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT); return f && f.precision > 0; } catch (e) { return false; } })();
    const NL = String.fromCharCode(10);
    const head = (deriv ? '#extension GL_OES_standard_derivatives : enable' + NL + '#define DERIV 1' + NL : '') + 'precision ' + (hp ? 'highp' : 'mediump') + ' float;' + NL;
    this.prog = this.mkProg(VS, head + FS_BODY);
    this.pprog = this.mkProg(VS, FS_PICK);
    this.bgProg = this.mkProg(VS_BG, FS_BG);
    this.flProg = this.mkProg(VS_FLOOR, FS_FLOOR);
    this.quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.fquad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.fquad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    // textura procedural de tejidos con mipmaps (y filtrado anisótropo si existe)
    const T = genTissueTex();
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, T.S, T.S, 0, gl.RGBA, gl.UNSIGNED_BYTE, T.data);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    const an = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    this.dprCap = GQ >= 1.3 ? 2 : 1.5; this.aoK = 1; this.bumpK = 1; this.exposure = 0.86; this.floor = true;
    this.meshes = [];
    this.cam = { tgt: [0, 92, 0], yaw: 0, pitch: 0.04, dist: 250, fov: 32 * D2R };
    this.goal = null;
    this.clip = [1, 0, 0, -1e5]; this.clipOn = false;
    this.selected = null; this.selT = 0;
    this.isolate = null; // Set de meshes visibles en modo aislar
    this.dirty = true;
    this.bg = [0.055, 0.075, 0.11];
    this.tema = TEMAS_GL[temaActual()] || TEMAS_GL.claro; this.exposure = this.tema.exp;
    this.fbo = null;
  }
  setTema(k) { this.tema = TEMAS_GL[k] || TEMAS_GL.claro; this.exposure = this.tema.exp; this.dirty = true; }
  mkProg(vs, fs) {
    const gl = this.gl;
    const sh = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
    if (vs.indexOf('aQ') >= 0) gl.bindAttribLocation(p, 0, 'aQ');
    else { gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aN'); gl.bindAttribLocation(p, 2, 'aT'); gl.bindAttribLocation(p, 3, 'aAO'); }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
    return { p, u };
  }
  /* Las mallas se acumulan en bloques de ≤65 535 vértices que comparten búferes; así las
     contiguas del mismo material se dibujan con una sola llamada (clave en móviles). */
  addMesh(m) {
    const g = m.geo, nv = g.pos.length / 3;
    const b = bounds(g); m.center = b.c; m.radius = b.r; m.bmin = b.min; m.bmax = b.max;
    if (!this.pend || this.pend.nv + nv > 65535) { this.flush(); this.pend = { nv: 0, ni: 0, list: [] }; }
    const p = this.pend;
    m.first = p.ni; m.count = g.idx.length; m.chunk = p;
    p.list.push({ g, v0: p.nv, i0: p.ni });
    p.nv += nv; p.ni += g.idx.length;
    m.pickId = this.meshes.length + 1;
    m.geo = null;
    this.meshes.push(m);
    return m;
  }
  flush() {
    const p = this.pend, gl = this.gl;
    this.pend = null;
    if (!p || !p.nv) return;
    const pos = new Float32Array(p.nv * 3), nao = new Int16Array(p.nv * 4), uv = new Float32Array(p.nv * 2), idx = new Uint16Array(p.ni);
    for (const { g, v0, i0 } of p.list) {
      pos.set(g.pos, v0 * 3); uv.set(g.uv, v0 * 2);
      const nv = g.pos.length / 3;
      for (let v = 0; v < nv; v++) {
        const o = (v0 + v) * 4;
        nao[o] = g.nor[v * 3] * 32767; nao[o + 1] = g.nor[v * 3 + 1] * 32767; nao[o + 2] = g.nor[v * 3 + 2] * 32767;
        nao[o + 3] = (g.ao ? g.ao[v] : 1) * 32767;
      }
      for (let i = 0; i < g.idx.length; i++) idx[i0 + i] = g.idx[i] + v0;
    }
    const mk = (t, d) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, gl.STATIC_DRAW); return b; };
    p.vb = mk(gl.ARRAY_BUFFER, pos); p.nb = mk(gl.ARRAY_BUFFER, nao); p.tb = mk(gl.ARRAY_BUFFER, uv); p.ib = mk(gl.ELEMENT_ARRAY_BUFFER, idx);
    p.list = null;
  }
  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap);
    const w = Math.max(1, Math.round(this.cv.clientWidth * dpr)), h = Math.max(1, Math.round(this.cv.clientHeight * dpr));
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; this.dirty = true; }
  }
  eye() {
    const c = this.cam, cp = Math.cos(c.pitch);
    return [c.tgt[0] + c.dist * cp * Math.sin(c.yaw), c.tgt[1] + c.dist * Math.sin(c.pitch), c.tgt[2] + c.dist * cp * Math.cos(c.yaw)];
  }
  vp() {
    const e = this.eye();
    const proj = M4.persp(this.cam.fov, this.cv.width / this.cv.height, Math.max(0.06, this.cam.dist * 0.025), this.cam.dist * 6 + (this.cam.dist < 40 ? 260 : 600));
    return { m: M4.mul(proj, M4.lookAt(e, this.cam.tgt, [0, 1, 0])), e };
  }
  camBasis() {
    const e = this.eye(), f = V3.norm(V3.sub(this.cam.tgt, e));
    const r = V3.norm(V3.cross(f, [0, 1, 0])), u = V3.cross(r, f);
    return { f, r, u };
  }
  orbit(dx, dy) { this.cam.yaw -= dx; this.cam.pitch = clamp(this.cam.pitch + dy, -1.52, 1.52); this.goal = null; this.dirty = true; }
  zoom(f) { this.cam.dist = clamp(this.cam.dist * f, 1.6, 600); this.goal = null; this.dirty = true; }
  pan(dx, dy) {
    const { r, u } = this.camBasis();
    const k = (2 * this.cam.dist * Math.tan(this.cam.fov / 2)) / this.cv.clientHeight;
    this.cam.tgt = V3.add(this.cam.tgt, V3.add(V3.mul(r, -dx * k), V3.mul(u, dy * k)));
    this.goal = null; this.dirty = true;
  }
  flyTo(tgt, dist, yaw, pitch) {
    this.goal = { tgt, dist, yaw: yaw === undefined ? this.cam.yaw : yaw, pitch: pitch === undefined ? this.cam.pitch : pitch };
    // tomar el camino angular más corto
    const tw = Math.PI * 2;
    while (this.goal.yaw - this.cam.yaw > Math.PI) this.goal.yaw -= tw;
    while (this.goal.yaw - this.cam.yaw < -Math.PI) this.goal.yaw += tw;
    this.dirty = true;
  }
  step() {
    if (!this.goal) return false;
    const g = this.goal, c = this.cam, a = 0.14;
    c.tgt = V3.lerp(c.tgt, g.tgt, a); c.dist = lerp(c.dist, g.dist, a);
    c.yaw = lerp(c.yaw, g.yaw, a); c.pitch = lerp(c.pitch, g.pitch, a);
    if (V3.dist(c.tgt, g.tgt) < 0.05 && Math.abs(c.dist - g.dist) < 0.1 && Math.abs(c.yaw - g.yaw) < 0.002 && Math.abs(c.pitch - g.pitch) < 0.002) this.goal = null;
    return true;
  }
  visibleMeshes(forPick) {
    const out = [];
    for (const m of this.meshes) {
      const L = LAYERS[m.layer];
      if (!L.on || m.hidden || (m.esc || '') !== (this.escena || '') || (m.sexo && m.sexo !== (this.sexo || 'm'))) continue;
      if (this.isolate && !this.isolate.has(m)) continue;
      if (forPick && (m.layer === 'piel' || L.op * (m.alpha || 1) < 0.45)) continue;
      out.push(m);
    }
    return out;
  }
  bindMesh(m) {
    const gl = this.gl, p = m.chunk;
    if (this.bound === p) return;
    this.bound = p;
    gl.bindBuffer(gl.ARRAY_BUFFER, p.vb); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, p.nb); gl.vertexAttribPointer(1, 3, gl.SHORT, true, 8, 0); gl.vertexAttribPointer(3, 1, gl.SHORT, true, 8, 6);
    gl.bindBuffer(gl.ARRAY_BUFFER, p.tb); gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.ib);
  }
  /* planos del campo de visión, para no dibujar lo que queda fuera de pantalla */
  frustum(m) {
    const pl = [];
    for (const [r, s] of [[0, 1], [0, -1], [1, 1], [1, -1]]) {
      const p = [m[3] + s * m[r], m[7] + s * m[4 + r], m[11] + s * m[8 + r], m[15] + s * m[12 + r]], l = Math.hypot(p[0], p[1], p[2]) || 1;
      pl.push(p.map((v) => v / l));
    }
    return pl;
  }
  dentro(pl, m) {
    const c = m.center;
    for (const p of pl) if (p[0] * c[0] + p[1] * c[1] + p[2] * c[2] + p[3] < -m.radius) return false;
    return true;
  }
  draw(now) {
    const gl = this.gl;
    this.resize();
    gl.viewport(0, 0, this.cv.width, this.cv.height);
    gl.clearColor(this.bg[0], this.bg[1], this.bg[2], 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
    const { m: vp, e } = this.vp();
    // fondo
    gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    for (let a = 1; a < 4; a++) gl.disableVertexAttribArray(a);
    gl.enableVertexAttribArray(0);
    gl.useProgram(this.bgProg.p);
    const asp = this.cv.width / this.cv.height;
    gl.uniform2f(this.bgProg.u.uAsp, Math.max(1, asp), Math.max(1, 1 / asp));
    const T = this.tema; gl.uniform3fv(this.bgProg.u.uTop, T.top); gl.uniform3fv(this.bgProg.u.uBot, T.bot); gl.uniform3fv(this.bgProg.u.uGlow, T.glow); gl.uniform1f(this.bgProg.u.uVig, T.vig);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
    const P = this.prog; gl.useProgram(P.p);
    gl.uniformMatrix4fv(P.u.uVP, false, vp);
    gl.uniform3fv(P.u.uEye, e);
    // luces ligadas a la cámara: principal (arriba-derecha), relleno (izquierda), contraluz (detrás)
    const { f: cf, r: cr, u: cu } = this.camBasis();
    const lv = (a, b, c) => V3.norm(V3.add(V3.add(V3.mul(cf, a), V3.mul(cr, b)), V3.mul(cu, c)));
    gl.uniform3fv(P.u.uL1, lv(-0.42, 0.62, 0.66)); gl.uniform3fv(P.u.uL2, lv(-0.55, -0.8, -0.05)); gl.uniform3fv(P.u.uL3, lv(0.85, 0.15, 0.45));
    gl.uniform1i(P.u.uTex, 0); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.uniform1f(P.u.uAOk, this.aoK); gl.uniform1f(P.u.uBump, this.bumpK); gl.uniform1f(P.u.uExp, this.exposure); gl.uniform3fv(P.u.uSelC, this.tema.sel);
    gl.uniform4fv(P.u.uClip, this.clip); gl.uniform1f(P.u.uClipOn, this.clipOn ? 1 : 0);
    const pulse = this.pulseOn ? 0.5 + 0.5 * Math.sin(now * 0.006) : 0.55;
    gl.uniform1f(P.u.uPulse, pulse);
    gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.enableVertexAttribArray(2); gl.enableVertexAttribArray(3);
    this.bound = null;
    const pl = this.frustum(vp);
    const vis = this.visibleMeshes(false).filter((m) => this.dentro(pl, m));
    const opaque = [], trans = [], ghost = [];
    for (const m of vis) {
      const a = LAYERS[m.layer].op * (m.alpha || 1);
      if (m.layer === 'piel') ghost.push(m);
      else if (a < 0.995) trans.push(m);
      else opaque.push(m);
    }
    const selSet = this.selected;
    const hasSel = !!selSet;
    const drawOne = (m, a) => {
      gl.uniform3fv(P.u.uC, m.color);
      gl.uniform1f(P.u.uA, a);
      gl.uniform1f(P.u.uStripe, m.stripe || 14);
      gl.uniform1f(P.u.uMat, m.mat === undefined ? 6 : m.mat);
      const sel = hasSel && selSet.has(m);
      gl.uniform1f(P.u.uSel, sel ? 1 : 0);
      gl.uniform1f(P.u.uDim, hasSel && !sel && this.dimOthers ? 0.55 : 1);
      this.bindMesh(m);
      gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, m.first * 2);
    };
    /* dibuja una lista uniendo en un solo lote las mallas contiguas con el mismo aspecto */
    const drawList = (list) => {
      let prev = null, run = 0, first = 0, sPrev = false;
      const soltar = () => { if (run) gl.drawElements(gl.TRIANGLES, run, gl.UNSIGNED_SHORT, first * 2); run = 0; };
      for (const m of list) {
        const s = hasSel && selSet.has(m);
        if (prev && prev.chunk === m.chunk && prev.first + prev.count === m.first && prev.look === m.look && s === sPrev) { run += m.count; prev = m; continue; }
        soltar();
        if (!prev || prev.look !== m.look || s !== sPrev) {
          gl.uniform3fv(P.u.uC, m.color); gl.uniform1f(P.u.uA, 1); gl.uniform1f(P.u.uStripe, m.stripe || 14);
          gl.uniform1f(P.u.uMat, m.mat === undefined ? 6 : m.mat);
          gl.uniform1f(P.u.uSel, s ? 1 : 0); gl.uniform1f(P.u.uDim, hasSel && !s && this.dimOthers ? 0.55 : 1);
        }
        this.bindMesh(m);
        first = m.first; run = m.count; prev = m; sPrev = s;
      }
      soltar();
    };
    gl.uniform1f(P.u.uGhost, 0);
    gl.disable(gl.BLEND); gl.depthMask(true);
    // las áreas de inserción van pegadas al hueso: se dibujan con desplazamiento de profundidad
    drawList(opaque.filter((m) => m.layer !== 'insercion'));
    const ins = opaque.filter((m) => m.layer === 'insercion');
    if (ins.length) { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -6); this.bound = null; drawList(ins); gl.disable(gl.POLYGON_OFFSET_FILL); }
    if (this.floor && e[1] > 0.5) { this.drawFloor(vp); this.bound = null; }
    if (trans.length) {
      const f = V3.norm(V3.sub(this.cam.tgt, e));
      trans.sort((a, b) => V3.dot(V3.sub(b.center, e), f) - V3.dot(V3.sub(a.center, e), f));
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      for (const m of trans) drawOne(m, LAYERS[m.layer].op * (m.alpha || 1));
    }
    if (ghost.length) {
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.depthMask(false);
      gl.uniform1f(P.u.uGhost, 1);
      for (const m of ghost) drawOne(m, LAYERS.piel.op);
      gl.depthMask(true); gl.uniform1f(P.u.uGhost, 0);
    }
    if (hasSel) {
      // «Rayos X»: la parte de la estructura seleccionada que queda tapada se ve como silueta cian
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false); gl.depthFunc(gl.GREATER);
      gl.uniform1f(P.u.uGhost, 2);
      for (const m of vis) if (selSet.has(m)) drawOne(m, 0.55 + 0.25 * pulse);
      gl.depthFunc(gl.LESS); gl.depthMask(true); gl.uniform1f(P.u.uGhost, 0);
    }
    gl.disable(gl.BLEND);
  }
  drawFloor(vp) {
    const gl = this.gl, F = this.flProg;
    gl.useProgram(F.p);
    gl.uniformMatrix4fv(F.u.uVP, false, vp);
    gl.uniform3fv(F.u.uDiscC, this.tema.disc); gl.uniform3fv(F.u.uRingC, this.tema.ring); gl.uniform3fv(F.u.uShC, this.tema.sh);
    for (let a = 1; a < 4; a++) gl.disableVertexAttribArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.fquad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.depthMask(true); gl.disable(gl.BLEND);
    gl.useProgram(this.prog.p);
    for (let a = 1; a < 4; a++) gl.enableVertexAttribArray(a);
  }
  ensureFbo() {
    const gl = this.gl, w = this.cv.width, h = this.cv.height;
    if (this.fbo && this.fbo.w === w && this.fbo.h === h) return this.fbo;
    if (this.fbo) { gl.deleteFramebuffer(this.fbo.f); gl.deleteTexture(this.fbo.t); gl.deleteRenderbuffer(this.fbo.d); }
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.fbo = { f, t, d, w, h };
    return this.fbo;
  }
  /* Devuelve la malla bajo el punto (coordenadas CSS relativas al canvas) */
  pick(cx, cy) {
    const gl = this.gl;
    this.resize();
    const fb = this.ensureFbo();
    const dpr = this.cv.width / this.cv.clientWidth;
    const px = Math.round(cx * dpr), py = Math.round(this.cv.height - cy * dpr);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb.f);
    gl.viewport(0, 0, fb.w, fb.h);
    gl.enable(gl.SCISSOR_TEST);
    const R = 3; // radio de tolerancia en píxeles
    gl.scissor(px - R, py - R, R * 2 + 1, R * 2 + 1);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    const P = this.pprog; gl.useProgram(P.p);
    const { m: vp } = this.vp();
    gl.uniformMatrix4fv(P.u.uVP, false, vp);
    gl.uniform4fv(P.u.uClip, this.clip); gl.uniform1f(P.u.uClipOn, this.clipOn ? 1 : 0);
    this.bound = null;
    for (let a = 0; a < 4; a++) gl.enableVertexAttribArray(a);
    const pl = this.frustum(vp);
    for (const m of this.visibleMeshes(true)) {
      if (!this.dentro(pl, m)) continue;
      if (m.layer === 'insercion') { gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -6); } else gl.disable(gl.POLYGON_OFFSET_FILL);
      const id = m.pickId;
      gl.uniform3f(P.u.uPick, (id & 255) / 255, ((id >> 8) & 255) / 255, ((id >> 16) & 255) / 255);
      this.bindMesh(m);
      gl.drawElements(gl.TRIANGLES, m.count, gl.UNSIGNED_SHORT, m.first * 2);
    }
    gl.disable(gl.POLYGON_OFFSET_FILL);
    const N = R * 2 + 1, buf = new Uint8Array(N * N * 4);
    gl.readPixels(px - R, py - R, N, N, gl.RGBA, gl.UNSIGNED_BYTE, buf);
    gl.disable(gl.SCISSOR_TEST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.dirty = true;
    // píxel central primero; si no hay nada, el más cercano dentro del radio
    let best = null, bd = 1e9;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const k = (y * N + x) * 4;
      const id = buf[k] | (buf[k + 1] << 8) | (buf[k + 2] << 16);
      if (!id) continue;
      const d = (x - R) * (x - R) + (y - R) * (y - R);
      if (d < bd) { bd = d; best = id; }
    }
    return best ? this.meshes[best - 1] || null : null;
  }
}
