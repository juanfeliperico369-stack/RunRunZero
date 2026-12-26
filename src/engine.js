/* ===== MOTOR 3D · WebGL1 propio (sin librerías) ===== */
const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp3 = (o, a, b, t) => { o[0] = a[0] + (b[0] - a[0]) * t; o[1] = a[1] + (b[1] - a[1]) * t; o[2] = a[2] + (b[2] - a[2]) * t; return o; };
const ONE = [1, 1, 1];

const M4 = {
  I() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  persp(o, fy, asp, n, f) {
    const t = 1 / Math.tan(fy / 2), nf = 1 / (n - f); o.fill(0);
    o[0] = t / asp; o[5] = t; o[10] = (f + n) * nf; o[11] = -1; o[14] = 2 * f * n * nf; return o;
  },
  look(o, ex, ey, ez, cx, cy, cz) {
    let zx = ex - cx, zy = ey - cy, zz = ez - cz, l = Math.hypot(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = zz, xz = -zx; l = Math.hypot(xx, xz) || 1; xx /= l; xz /= l;
    const yx = zy * xz, yy = zz * xx - zx * xz, yz = -zy * xx;
    o[0] = xx; o[1] = yx; o[2] = zx; o[3] = 0; o[4] = 0; o[5] = yy; o[6] = zy; o[7] = 0;
    o[8] = xz; o[9] = yz; o[10] = zz; o[11] = 0;
    o[12] = -(xx * ex + xz * ez); o[13] = -(yx * ex + yy * ey + yz * ez); o[14] = -(zx * ex + zy * ey + zz * ez); o[15] = 1; return o;
  },
  _t: new Float32Array(16),
  mul(o, a, b) {
    const t = M4._t;
    for (let c = 0; c < 4; c++) {
      const b0 = b[c * 4], b1 = b[c * 4 + 1], b2 = b[c * 4 + 2], b3 = b[c * 4 + 3];
      t[c * 4] = a[0] * b0 + a[4] * b1 + a[8] * b2 + a[12] * b3;
      t[c * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9] * b2 + a[13] * b3;
      t[c * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      t[c * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    o.set(t); return o;
  },
  // T * Ry * Rx * Rz * S
  trs(o, x, y, z, ry = 0, rx = 0, rz = 0, kx = 1, ky = kx, kz = kx) {
    const cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), cz = Math.cos(rz), sz = Math.sin(rz);
    const a00 = cy, a01 = sy * sx, a02 = sy * cx, a11 = cx, a12 = -sx, a20 = -sy, a21 = cy * sx, a22 = cy * cx;
    o[0] = (a00 * cz + a01 * sz) * kx; o[1] = (a11 * sz) * kx; o[2] = (a20 * cz + a21 * sz) * kx; o[3] = 0;
    o[4] = (-a00 * sz + a01 * cz) * ky; o[5] = (a11 * cz) * ky; o[6] = (-a20 * sz + a21 * cz) * ky; o[7] = 0;
    o[8] = a02 * kz; o[9] = a12 * kz; o[10] = a22 * kz; o[11] = 0;
    o[12] = x; o[13] = y; o[14] = z; o[15] = 1; return o;
  }
};

/* ---------- Atlas de texturas (Canvas2D → WebGL) ---------- */
const AT = { W: 1024, H: 1024, white: [16 / 1024, 990 / 2048], r: {} };
const WUV = AT.white;

/* ---------- Constructor de mallas low-poly ---------- */
class MB {
  constructor() { this.d = []; this.T = M4.I(); this.st = []; }
  at(x, y, z, ry, rx, rz, kx, ky, kz, fn) {
    const m = M4.trs(new Float32Array(16), x, y, z, ry, rx, rz, kx, ky, kz);
    this.st.push(this.T); this.T = M4.mul(new Float32Array(16), this.T, m); fn(this); this.T = this.st.pop(); return this;
  }
  tp(p) { const m = this.T; return [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]]; }
  tri(a, b, c, col, e = 0, ta = WUV, tb = WUV, tc = WUV) {
    a = this.tp(a); b = this.tp(b); c = this.tp(c);
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const d = this.d;
    d.push(a[0], a[1], a[2], nx, ny, nz, col[0], col[1], col[2], e, ta[0], ta[1]);
    d.push(b[0], b[1], b[2], nx, ny, nz, col[0], col[1], col[2], e, tb[0], tb[1]);
    d.push(c[0], c[1], c[2], nx, ny, nz, col[0], col[1], col[2], e, tc[0], tc[1]);
  }
  quad(a, b, c, d, col, e = 0, uv) {
    if (uv) { const [u0, v0, u1, v1] = uv; this.tri(a, b, c, col, e, [u0, v1], [u1, v1], [u1, v0]); this.tri(a, c, d, col, e, [u0, v1], [u1, v0], [u0, v0]); }
    else { this.tri(a, b, c, col, e); this.tri(a, c, d, col, e); }
  }
  box(x, y, z, w, h, dd, col, e = 0) {
    const a = w / 2, b = h / 2, c = dd / 2;
    const p = [[x - a, y - b, z - c], [x + a, y - b, z - c], [x + a, y + b, z - c], [x - a, y + b, z - c], [x - a, y - b, z + c], [x + a, y - b, z + c], [x + a, y + b, z + c], [x - a, y + b, z + c]];
    this.quad(p[4], p[5], p[6], p[7], col, e); this.quad(p[1], p[0], p[3], p[2], col, e);
    this.quad(p[0], p[4], p[7], p[3], col, e); this.quad(p[5], p[1], p[2], p[6], col, e);
    this.quad(p[3], p[7], p[6], p[2], col, e); this.quad(p[0], p[1], p[5], p[4], col, e);
  }
  // cilindro vertical (base en y), r2 = radio superior (cono si 0)
  cyl(x, y, z, r, h, seg, col, e = 0, r2 = r, caps = true) {
    for (let i = 0; i < seg; i++) {
      const a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
      const c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const b0 = [x + c0 * r, y, z + s0 * r], b1 = [x + c1 * r, y, z + s1 * r], t0 = [x + c0 * r2, y + h, z + s0 * r2], t1 = [x + c1 * r2, y + h, z + s1 * r2];
      if (r2 > 0.0001) this.quad(b0, b1, t1, t0, col, e); else this.tri(b0, b1, t0, col, e);
      if (caps) { this.tri([x, y, z], b1, b0, col, e); if (r2 > 0.0001) this.tri([x, y + h, z], t0, t1, col, e); }
    }
  }
  ico(x, y, z, r, col, e = 0, ky = 1, rng = null, jit = 0) {
    const t = (1 + Math.sqrt(5)) / 2;
    const v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(p => {
      const l = Math.hypot(p[0], p[1], p[2]); const j = rng ? 1 + (rng() - 0.5) * jit : 1;
      return [x + p[0] / l * r * j, y + p[1] / l * r * ky * j, z + p[2] / l * r * j];
    });
    const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
    for (const q of f) this.tri(v[q[0]], v[q[1]], v[q[2]], col, e);
  }
  hemi(x, y, z, r, seg, rings, col, e = 0) {
    for (let j = 0; j < rings; j++) {
      const p0 = j / rings * Math.PI / 2, p1 = (j + 1) / rings * Math.PI / 2;
      for (let i = 0; i < seg; i++) {
        const a0 = i / seg * Math.PI * 2, a1 = (i + 1) / seg * Math.PI * 2;
        const P = (a, p) => [x + Math.cos(a) * Math.cos(p) * r, y + Math.sin(p) * r, z + Math.sin(a) * Math.cos(p) * r];
        this.quad(P(a0, p0), P(a1, p0), P(a1, p1), P(a0, p1), col, e);
      }
    }
  }
  // cuña: rampa a lo largo de -z, altura h al final
  wedge(x, z0, w, len, h, col, e = 0) {
    const a = w / 2, z1 = z0 - len;
    const A = [x - a, 0, z0], B = [x + a, 0, z0], C = [x + a, h, z1], D = [x - a, h, z1], E = [x - a, 0, z1], F = [x + a, 0, z1];
    this.quad(A, B, C, D, col, e); this.quad(E, F, C, D, col, e);
    this.tri(A, E, D, col, e); this.tri(B, F, C, col, e);
  }
}

/* ---------- Renderizador ---------- */
const VS = `attribute vec3 aP;attribute vec3 aN;attribute vec4 aQ;attribute vec2 aT;
#define aC vec4(aQ.r,aQ.g*2.0,aQ.ba)

uniform mat4 uM,uV,uP;uniform vec2 uBend;uniform vec4 uHill;uniform float uH0;uniform float uPal;uniform float uTime;uniform float uSway;uniform vec3 uTint,uTintE,uK0,uK1,uK2,uK3,uK4;
varying vec3 vN;varying vec3 vC;varying float vE;varying vec2 vT;varying float vD;varying float vH;varying vec3 vW;varying float vPF;
void main(){vec4 w=uM*vec4(aP,1.0);vH=w.y;vPF=uPal;if(uSway>0.5&&uPal>0.5&&aC.r<0.06&&aP.y>0.9){float sw=sin(uTime*1.7+w.z*0.21+w.x*0.37)*0.045*aP.y;w.x+=sw;w.z+=sw*0.6;}if(uHill.w>0.5){float sa=uHill.z-w.z;w.y+=clamp((sa-150.0)/250.0,0.0,1.0)*(6.0*sin(uHill.x-w.z*0.0105)+2.2*sin(uHill.y-w.z*0.027))-uH0;}vec4 v=uV*w;float z=min(v.z,0.0);v.x+=uBend.x*z*z;v.y+=uBend.y*z*z;
gl_Position=uP*v;vN=(uM*vec4(aN,0.0)).xyz;vE=aC.a;vT=aT;vD=-v.z;vW=w.xyz;
float k=aC.r*4.0;vec3 pc=uK0*max(0.0,1.0-abs(k))+uK1*max(0.0,1.0-abs(k-1.0))+uK2*max(0.0,1.0-abs(k-2.0))+uK3*max(0.0,1.0-abs(k-3.0))+uK4*max(0.0,1.0-abs(k-4.0));
vec3 dc=aC.rgb*mix(uTint,uTintE,step(0.5,aC.a));vC=mix(dc,pc*aC.g*uTint,uPal);}`;
const FS = `precision mediump float;uniform sampler2D uTex;uniform vec3 uFog,uL,uCam;uniform float uAmb,uSun,uEmit,uAlpha,uCut;uniform vec2 uFogR;
varying vec3 vN;varying vec3 vC;varying float vE;varying vec2 vT;varying float vD;varying float vH;varying vec3 vW;varying float vPF;
void main(){vec4 t=texture2D(uTex,vT);if(t.a<uCut)discard;vec3 base=vC*t.rgb;
vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float d=max(dot(n,uL),0.0);d=mix(d,floor(d*3.0+0.5)/3.0,0.3);
vec3 V=normalize(uCam-vW);float sp=pow(max(dot(reflect(-uL,n),V),0.0),18.0)*0.24*uSun*(1.0-0.75*vPF);float rim=pow(1.0-max(dot(n,V),0.0),3.0)*0.2;
float ao=mix(mix(0.68,1.0,clamp(vH*1.3+0.2,0.0,1.0)),1.0,step(0.8,n.y));
vec3 c=base*(uAmb*(0.72+0.28*n.y)+uSun*d)*ao+vec3(sp)+base*rim*uAmb;c=mix(c,base*1.3,vE*uEmit);c=mix(vec3(dot(c,vec3(0.299,0.587,0.114))),c,mix(0.9,1.0,vE*uEmit));
float f=clamp((vD-uFogR.x)/(uFogR.y-uFogR.x),0.0,1.0);c=mix(c,uFog,f*f);gl_FragColor=vec4(c,t.a*uAlpha);}`;
const SVS = `attribute vec2 aP;varying vec2 vU;void main(){vU=aP*0.5+0.5;gl_Position=vec4(aP,0.9999,1.0);}`;
const SFS = `precision mediump float;varying vec2 vU;uniform vec3 uTop,uHor,uSunC,uSun;uniform float uStars,uAsp,uHy,uTime;
void main(){float h=clamp((vU.y-uHy)/(1.0-uHy),0.0,1.0);vec3 c=mix(uHor,uTop,pow(h,0.75));
vec2 p=vec2((vU.x-0.5)*uAsp,vU.y);float sd=length(p-uSun.xy);c=mix(c,uSunC,smoothstep(uSun.z,uSun.z*0.82,sd)*step(0.001,h));
c+=uSunC*0.18*smoothstep(uSun.z*3.5,0.0,sd)*step(0.001,h);
if(uStars>0.0){vec2 g=floor(p*120.0);float r=fract(sin(dot(g,vec2(12.9898,78.233)))*43758.5453);c+=step(0.993,r)*uStars*h*(0.6+0.4*sin(uTime*3.0+r*40.0));}
gl_FragColor=vec4(c,1.0);}`;

/* (3.0) Pasada de tinta: dibuja Orbe como novela gráfica. Bordes por profundidad (la profundidad es plana en los planos, así que
   solo marca siluetas), semitono, cortes de gubia (3.1: semitono negativo), achurado, duotono, descalce de imprenta y papel. Si el celular no tiene WEBGL_depth_texture, no se usa. */
const PFS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vU;uniform sampler2D uC,uD;uniform vec2 uR;uniform vec4 uA,uB,uG;uniform vec3 uI,uPa;uniform float uT,uInv,uPx;uniform vec2 uPix;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float no(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h1(i),h1(i+vec2(1.0,0.0)),f.x),mix(h1(i+vec2(0.0,1.0)),h1(i+vec2(1.0,1.0)),f.x),f.y);}
float iz(vec2 u){return (400.1-(texture2D(uD,u).r*2.0-1.0)*399.9)/80.0;}
float lu(vec3 c){return dot(c,vec3(0.299,0.587,0.114));}
float b2(vec2 a){a=floor(a);return fract(a.x*0.5+a.y*a.y*0.75);}
/* pixel art: bloques, paleta corta, tramado de Bayer 4x4 y contorno de un pixel donde algo cercano tapa lo de atrás */
vec3 pixel(vec2 fc){float b=uPix.y;vec2 g=floor(fc/b),u=(g+0.5)*b/uR,h=b*0.25/uR,o=b/uR;
vec3 c=(texture2D(uC,u+h).rgb+texture2D(uC,u-h).rgb+texture2D(uC,u+vec2(h.x,-h.y)).rgb+texture2D(uC,u+vec2(-h.x,h.y)).rgb)*0.25;
float i0=iz(u),m=max(max(iz(u-vec2(o.x,0.0)),iz(u+vec2(o.x,0.0))),max(iz(u-vec2(0.0,o.y)),iz(u+vec2(0.0,o.y))));
float e=step(0.16,(m-i0)/m)*step(0.03,m),d=b2(g*0.5)*0.25+b2(g)-0.46875,l=lu(c);
if(uPix.x>1.5){l=clamp(l+0.34*(c.r-c.b),0.0,1.0);float n=clamp(floor(pow(l,0.85)*4.0+d*0.5),0.0,3.0)/3.0;return mix(mix(uI,uPa,n),uI,e);}
c=clamp(mix(vec3(l),c,uB.y),0.0,1.0);c=floor(c*uB.x+0.5+d*0.4)/uB.x;return mix(c,uI,e*0.9);}
void main(){vec2 fc=gl_FragCoord.xy,px=1.0/uR;if(uPix.x>0.5){gl_FragColor=vec4(pixel(fc),1.0);return;}float s=floor(uT*7.0)*3.7;
vec2 w=(vec2(no(fc/(uPx*17.0)+s),no(fc.yx/(uPx*19.0)-s))-0.5)*uG.x*uPx;vec2 u=vU+w*px*0.5;
vec3 c=texture2D(uC,vU).rgb;if(uG.z>0.0){vec2 m=vec2(uG.z*uPx,uG.z*uPx*0.6)*px;c.r=texture2D(uC,vU+m).r;c.b=texture2D(uC,vU-m).b;}
vec2 t=px*uA.y*uPx;float i0=iz(u),il=iz(u-vec2(t.x,0.0)),ir=iz(u+vec2(t.x,0.0)),iu=iz(u+vec2(0.0,t.y)),id=iz(u-vec2(0.0,t.y));
float e=smoothstep(0.035,0.12,(abs(il+ir-2.0*i0)+abs(iu+id-2.0*i0))/i0)*smoothstep(0.008,0.03,i0);
float l=lu(c),lx=lu(texture2D(uC,u+vec2(t.x,0.0)).rgb),ly=lu(texture2D(uC,u+vec2(0.0,t.y)).rgb),l0=lu(texture2D(uC,u).rgb);
e=max(e,smoothstep(0.14,0.4,abs(lx-l0)+abs(ly-l0))*0.55*smoothstep(0.012,0.05,i0));
float L=floor(l*uB.x+0.5)/uB.x;c*=mix(1.0,clamp(L/max(l,0.03),0.55,1.6),0.8);l=lu(c);
c=mix(vec3(l),c,uB.y);float k=uB.w*smoothstep(0.18,0.38,c.r-max(c.g,c.b));if(uB.y<0.2){vec3 o=texture2D(uC,vU).rgb;k=uB.w*smoothstep(0.22,0.4,o.r-max(o.g,o.b));}
float q=uInv>0.5?1.0-l:l;c=mix(c,mix(uI,uPa,smoothstep(0.1,0.82,q)),uB.z*(1.0-k));if(k>0.0)c=mix(c,vec3(0.8,0.07,0.09)*(0.55+0.75*l),k);
float dk=uG.w*uPx;if(uA.z>0.0){vec2 r=vec2(fc.x*0.7071-fc.y*0.7071,fc.x*0.7071+fc.y*0.7071)/dk;float d=length(fract(r)-0.5),R=sqrt(clamp(0.72-l,0.0,0.72))*0.72;c=mix(c,c*0.5+uI*0.12,(1.0-smoothstep(R-0.09,R+0.09,d))*uA.z);}
if(uA.z<0.0){vec2 r=vec2(fc.x*0.94+fc.y*0.34,fc.y*0.94-fc.x*0.34)/dk;r.y+=(no(fc/(uPx*46.0))-0.5)*1.5;float y=floor(r.y);r.x=r.x*0.2+h1(vec2(y,7.0))*9.0;float x=fract(r.x),j=h1(vec2(floor(r.x),y)),R=clamp(0.55-l,0.0,0.55)*(0.62+0.5*j)*sqrt(4.0*x*(1.0-x));
c=mix(c,c*0.45+uI*0.16,(1.0-smoothstep(R-0.08,R+0.08,abs(fract(r.y)-0.5+(j-0.5)*0.24)+0.05))*-uA.z);}
if(uA.w>0.0){float n1=no(fc/(uPx*9.0))*1.6,a=abs(fract((fc.x+fc.y)/(dk*1.25)+n1*0.12)-0.5),b=abs(fract((fc.x-fc.y)/(dk*1.25)-n1*0.12)-0.5);float h=(1.0-smoothstep(0.1,0.2,a))*smoothstep(0.62,0.4,l)+(1.0-smoothstep(0.08,0.18,b))*smoothstep(0.36,0.2,l);c=mix(c,mix(c*0.35,uI,0.6),clamp(h,0.0,1.0)*uA.w*0.8);}
c=mix(c,uInv>0.5?uPa:uI,clamp(e*uA.x,0.0,1.0));c+=(h1(fc+s)-0.5)*uG.y+(no(fc/(uPx*3.0))-0.5)*uG.y*0.6;gl_FragColor=vec4(c,1.0);}`;

const R = {
  gl: null, cv: null, meshes: [], dpr: 1, w: 1, h: 1, lost: false,
  V: M4.I(), P: M4.I(), _m: new Float32Array(16), last: null, U: {}, SU: {},
  init(cv) {
    this.cv = cv;
    const opt = { antialias: false, alpha: false, depth: true, stencil: false, powerPreference: 'default', preserveDrawingBuffer: false };
    const gl = cv.getContext('webgl', opt) || cv.getContext('experimental-webgl', opt);
    if (!gl) return false;
    this.gl = gl;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; }, false);
    cv.addEventListener('webglcontextrestored', () => { this.setup(); this.meshes.forEach(m => this._up(m)); if (this.atlasCanvas) this.texture(this.atlasCanvas); this.lost = false; }, false);
    this.setup(); return true;
  },
  _prog(vs, fs) {
    const gl = this.gl, mk = (t, s) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error('shader: ' + gl.getShaderInfoLog(sh)); return sh; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aP'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('link: ' + gl.getProgramInfoLog(p));
    return p;
  },
  setup() {
    const gl = this.gl;
    this.prog = this._prog(VS, FS); this.sprog = this._prog(SVS, SFS);
    const U = this.U = {}, n = gl.getProgramParameter(this.prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(this.prog, i); U[a.name] = gl.getUniformLocation(this.prog, a.name); }
    const SU = this.SU = {}, n2 = gl.getProgramParameter(this.sprog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n2; i++) { const a = gl.getActiveUniform(this.sprog, i); SU[a.name] = gl.getUniformLocation(this.sprog, a.name); }
    this.A = ['aP', 'aN', 'aQ', 'aT'].map(k => gl.getAttribLocation(this.prog, k));
    this.sA = gl.getAttribLocation(this.sprog, 'aP');
    this.sbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.sbuf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    this.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this._ff = false; this.last = null; this.fb = null; this.pprog = null; this.dext = gl.getExtension('WEBGL_depth_texture');   /* (3.0) pasada de tinta */
  },
  /* ink: { k: [12 números], a: tinta, b: papel, inv } o null. Se enciende desde el juego; quien no lo use (Motor City) dibuja igual que antes */
  ink: null,
  _fbo() {
    const gl = this.gl, F = this.fb; if (F && F.w === this.w && F.h === this.h) return true;
    if (F) { gl.deleteTexture(F.c); gl.deleteTexture(F.d); gl.deleteFramebuffer(F.f); this.fb = null; }
    try {
      if (!this.pprog) { this.pprog = this._prog(SVS, PFS); const PU = this.PU = {}; for (const k of ['uC', 'uD', 'uR', 'uA', 'uB', 'uG', 'uI', 'uPa', 'uT', 'uInv', 'uPx', 'uPix']) PU[k] = gl.getUniformLocation(this.pprog, k); this.pA = gl.getAttribLocation(this.pprog, 'aP'); }
      const mk = (f, i, t, fl) => { const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, i, this.w, this.h, 0, f, t, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, fl], [gl.TEXTURE_MAG_FILTER, fl], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); return x; };
      const c = mk(gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR), d = mk(gl.DEPTH_COMPONENT, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, gl.NEAREST), f = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c, 0); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, d, 0);
      const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE; gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (!ok) { this.dext = null; return false; }
      this.fb = { f, c, d, w: this.w, h: this.h }; return true;
    } catch (e) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); this.dext = null; return false; }
  },
  end(time) {
    if (this._ff) { this.gl.frontFace(this.gl.CCW); this._ff = false; }
    if (!this._on) return; const gl = this.gl, I = this.ink, k = I.k, U = this.PU; this._on = false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h); gl.useProgram(this.pprog); gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.fb.d); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fb.c); gl.uniform1i(U.uC, 0); gl.uniform1i(U.uD, 1);
    gl.uniform2f(U.uR, this.w, this.h); gl.uniform4f(U.uA, k[0], k[1], k[2], k[3]); gl.uniform4f(U.uB, k[4], k[5], k[6], k[7]); gl.uniform4f(U.uG, k[8], k[9], k[10], k[11]);
    gl.uniform3fv(U.uI, I.a); gl.uniform3fv(U.uPa, I.b); gl.uniform1f(U.uT, I.still ? 0 : time % 60); gl.uniform1f(U.uInv, I.inv ? 1 : 0); gl.uniform1f(U.uPx, Math.max(0.6, this.dpr)); gl.uniform2f(U.uPix, I.pix || 0, Math.max(2, Math.round(Math.min(this.w, this.h) / 200)));
    for (let i = 1; i < 4; i++) if (this.A[i] >= 0) gl.disableVertexAttribArray(this.A[i]);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sbuf); gl.enableVertexAttribArray(this.pA); gl.vertexAttribPointer(this.pA, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); this.last = null;
  },
  texture(canvas) {
    const gl = this.gl; this.atlasCanvas = canvas; gl.bindTexture(gl.TEXTURE_2D, this.tex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
  },
  /* (3.2) Los modelos se arman la primera vez que hacen falta (o en los ratos libres de la portada) y quedan empacados:
     cada vértice una sola vez y en 28 bytes en vez de 48 (posición exacta, normal en 8 bits, color y textura en 16). */
  _up(m) {
    if (!m.p) return; const gl = this.gl, x = m.p; m.b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, m.b); gl.bufferData(gl.ARRAY_BUFFER, x.v, gl.STATIC_DRAW);
    m.ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, x.i, gl.STATIC_DRAW); this.last = null;
  },
  empaca(d) {
    const n = d.length / 12; let T = 16; while (T < n * 2) T *= 2;
    const u = new Uint32Array(d.buffer, d.byteOffset, d.length), tab = new Int32Array(T).fill(-1), de = new Uint32Array(n), i = new Uint32Array(n); let q = 0;
    for (let j = 0; j < n; j++) {
      const a = j * 12; let h = Math.imul(u[a] ^ (u[a + 1] >>> 3), 0x9e3779b1) ^ Math.imul(u[a + 2] ^ (u[a + 3] >>> 5), 0x85ebca6b) ^ Math.imul(u[a + 4] ^ u[a + 6], 0xc2b2ae35) ^ u[a + 10]; h ^= h >>> 15; h = Math.imul(h, 0x9e3779b1); h ^= h >>> 13; h &= T - 1;
      for (;; h = (h + 1) & (T - 1)) {
        const t = tab[h]; if (t < 0) { de[q] = a; tab[h] = q; i[j] = q++; break; }
        const b = de[t]; let k = 0; while (k < 12 && u[b + k] === u[a + k]) k++; if (k === 12) { i[j] = t; break; }
      }
    }
    const v = new ArrayBuffer(q * 28), F = new Float32Array(v), B = new Int8Array(v), S = new Uint16Array(v), c8 = x => Math.round(Math.max(-1, Math.min(1, x)) * 127), c16 = x => Math.round(Math.max(0, Math.min(1, x)) * 65535);
    for (let j = 0; j < q; j++) {
      const a = de[j], f = j * 7, b = j * 28, w = j * 14; F[f] = d[a]; F[f + 1] = d[a + 1]; F[f + 2] = d[a + 2]; B[b + 12] = c8(d[a + 3]); B[b + 13] = c8(d[a + 4]); B[b + 14] = c8(d[a + 5]);
      S[w + 8] = c16(d[a + 6]); S[w + 9] = c16(d[a + 7] / 2); S[w + 10] = c16(d[a + 8]); S[w + 11] = c16(d[a + 9]); S[w + 12] = c16(d[a + 10]); S[w + 13] = c16(d[a + 11]);
    }
    return { v, f: F, q, i: q > 65535 ? i : new Uint16Array(i) };
  },
  suelta(m) {   /* lo contrario de empacar: los doce números de cada esquina, para armar la versión lejana */
    const { v, f, i } = m.p, B = new Int8Array(v), S = new Uint16Array(v), d = new Float32Array(i.length * 12);
    for (let j = 0; j < i.length; j++) { const t = i[j], a = j * 12; for (let k = 0; k < 3; k++) { d[a + k] = f[t * 7 + k]; d[a + 3 + k] = B[t * 28 + 12 + k] / 127; } for (let k = 0; k < 6; k++) d[a + 6 + k] = S[t * 14 + 8 + k] / 65535 * (k === 1 ? 2 : 1); } return d;
  },
  mesh(mb) { const m = { hacer: mb, n: 0, b: null, p: null }; this.meshes.push(m); return m; },
  arma(m) {
    let mb = m.hacer; if (!mb) return; m.hacer = null; if (mb.perezoso) mb = mb.perezoso(); const d = new Float32Array(mb.d); m.n = d.length / 12; m.p = this.empaca(d); this._up(m);
    if (mb.lo) { m.lo = this.mesh(mb.lo); m.lk = mb.lk || 1; }
  },
  /* adelanta modelos pendientes mientras quede tiempo; devuelve false cuando ya no falta ninguno */
  calienta(ms) { const t = performance.now(); if (this.lost) return true; for (let i = this.tibio || 0; i < this.meshes.length; i++) { this.tibio = i; if (this.meshes[i].hacer) { this.arma(this.meshes[i]); if (performance.now() - t > ms) return true; } } this.tibio = this.meshes.length; return false; },
  /* (3.0) versión lejana: junta los vértices que caen en la misma celda y suelta los triángulos que desaparecen (no abre huecos) */
  lejos(m, g = 1) {
    const d = this.suelta(m), N = 12, a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < d.length; i += N) for (let k = 0; k < 3; k++) { const v = d[i + k]; if (v < a[k]) a[k] = v; if (v > b[k]) b[k] = v; }
    const c = g * Math.min(0.26, Math.max(0.045, Math.max(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / 55)), K = new Map(), id = new Int32Array(d.length / N), P = [];
    for (let i = 0, j = 0; i < d.length; i += N, j++) { const k = Math.round((d[i] - a[0]) / c) * 4194304 + Math.round((d[i + 1] - a[1]) / c) * 2048 + Math.round((d[i + 2] - a[2]) / c); let q = K.get(k); if (q === undefined) { q = P.length; K.set(k, q); P.push([0, 0, 0, 0]); } const o = P[q]; o[0] += d[i]; o[1] += d[i + 1]; o[2] += d[i + 2]; o[3]++; id[j] = q; }
    const o = []; for (let t = 0; t < id.length; t += 3) { if (id[t] === id[t + 1] || id[t + 1] === id[t + 2] || id[t] === id[t + 2]) continue; for (let j = t; j < t + 3; j++) { const q = P[id[j]], i = j * N; o.push(q[0] / q[3], q[1] / q[3], q[2] / q[3]); for (let k = 3; k < N; k++) o.push(d[i + k]); } }
    if (!o.length || o.length >= d.length * 0.8) return m; const x = this.mesh({ d: o }); this.arma(x); return x;
  },
  free(m) { if (!m) return; if (m.lo) this.free(m.lo); if (m.lq && m.lq !== m) this.free(m.lq); const i = this.meshes.indexOf(m); if (i >= 0) { this.meshes.splice(i, 1); if (i < (this.tibio || 0)) this.tibio--; } if (m.b) this.gl.deleteBuffer(m.b); if (m.ib) this.gl.deleteBuffer(m.ib); if (this.last === m) this.last = null; },
  resize(scale) {
    const d = Math.min(window.devicePixelRatio || 1, 2) * scale; this.dpr = d;
    const w = Math.max(1, Math.round(this.cv.clientWidth * d)), h = Math.max(1, Math.round(this.cv.clientHeight * d));
    if (this.cv.width !== w || this.cv.height !== h) { this.cv.width = w; this.cv.height = h; }
    this.w = w; this.h = h;
  },
  // env: {top,hor,fog,fogR,sun,sunC,stars,amb,sunI,emit,L,bend}
  begin(cam, env, time) {
    const gl = this.gl; if (!gl || this.lost) return false; if (this.pide) { const m = this.pide; this.pide = null; if (m.p && m.b) m.lq = this.lejos(m, this.pideG); }
    this._on = !!(this.ink && this.dext && this._fbo()); gl.bindFramebuffer(gl.FRAMEBUFFER, this._on ? this.fb.f : null);
    gl.viewport(0, 0, this.w, this.h);
    gl.clearColor(env.hor[0], env.hor[1], env.hor[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const asp = this.w / this.h;
    M4.persp(this.P, cam.fov, asp, 0.1, 400);
    M4.look(this.V, cam.ex, cam.ey, cam.ez, cam.cx, cam.cy, cam.cz);
    // cielo
    gl.useProgram(this.sprog); gl.depthMask(false);
    const S = this.SU;
    gl.uniform3fv(S.uTop, env.top); gl.uniform3fv(S.uHor, env.hor); gl.uniform3fv(S.uSunC, env.sunC);
    gl.uniform3f(S.uSun, env.sun[0], env.sun[1], env.sun[2]); gl.uniform1f(S.uStars, env.stars);
    gl.uniform1f(S.uAsp, asp); gl.uniform1f(S.uHy, env.hy); gl.uniform1f(S.uTime, time);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.sbuf);
    for (let i = 1; i < 4; i++) if (this.A[i] >= 0) gl.disableVertexAttribArray(this.A[i]);
    gl.enableVertexAttribArray(this.sA); gl.vertexAttribPointer(this.sA, 2, gl.FLOAT, false, 0, 0);
    gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthMask(true);
    // mundo
    gl.useProgram(this.prog); const U = this.U;
    gl.uniformMatrix4fv(U.uP, false, this.P); gl.uniformMatrix4fv(U.uV, false, this.V);
    gl.uniform2f(U.uBend, env.bend[0], env.bend[1]); this.bx = env.bend[0]; this.hm = env.hr ? 80 : 12; gl.uniform4f(U.uHill, env.hill[0], env.hill[1], env.hill[2], env.hill[3]); gl.uniform1f(U.uH0, env.h0);
    gl.uniform3fv(U.uFog, env.hor); gl.uniform2f(U.uFogR, env.fogR[0], env.fogR[1]);
    gl.uniform3fv(U.uL, env.L); gl.uniform1f(U.uAmb, env.amb); gl.uniform1f(U.uSun, env.sunI);
    gl.uniform1f(U.uEmit, env.emit); this.emit = env.emit; this._e = env.emit;
    if (U.uCam) gl.uniform3f(U.uCam, cam.ex, cam.ey, cam.ez); if (U.uTime) gl.uniform1f(U.uTime, time);
    gl.uniform1f(U.uAlpha, 1); gl.uniform1f(U.uCut, 0.5); gl.uniform1f(U.uPal, 0); if (U.uSway) gl.uniform1f(U.uSway, 1);
    gl.uniform3fv(U.uTint, ONE); gl.uniform3fv(U.uTintE, ONE);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex); gl.uniform1i(U.uTex, 0);
    for (let i = 0; i < 4; i++) if (this.A[i] >= 0) gl.enableVertexAttribArray(this.A[i]);
    this.last = null; this._tint = null; this._tintE = null; this._pal = 0; this.draws = 0; this.tris = 0;
    return true;
  },
  /* 2.5.1: el viento mece la vegetación, no las montañas ni las colinas (antes la montaña de 30 m se separaba de su nieve) */
  sway(on) { if (this.U.uSway) this.gl.uniform1f(this.U.uSway, on ? 1 : 0); },
  pal(on, k) {
    const gl = this.gl, U = this.U; gl.uniform1f(U.uPal, on ? 1 : 0); this._pal = on;
    if (k) { gl.uniform3fv(U.uK0, k[0]); gl.uniform3fv(U.uK1, k[1]); gl.uniform3fv(U.uK2, k[2]); gl.uniform3fv(U.uK3, k[3]); gl.uniform3fv(U.uK4, k[4]); }
  },
  lodZ: -55, lkMax: 9, tris: 0, _ff: false,   /* (3.0) más allá de esta distancia se dibuja la versión simple del modelo */
  /* (3.1) ¿se puede saltar? Esfera del modelo contra los dos costados y la espalda de la cámara, con la curva de la vía incluida. Arriba y abajo no se recorta (hay cerros). */
  fuera(m, M) {
    if (m.R === undefined) { const d = m.p.f, a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (let i = 0; i < d.length; i += 7) for (let k = 0; k < 3; k++) { const v = d[i + k]; if (v < a[k]) a[k] = v; if (v > b[k]) b[k] = v; } m.C = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; let q = 0; for (let i = 0; i < d.length; i += 7) q = Math.max(q, (d[i] - m.C[0]) ** 2 + (d[i + 1] - m.C[1]) ** 2 + (d[i + 2] - m.C[2]) ** 2); m.R = Math.sqrt(q); }
    const V = this.V, C = m.C, x = M[0] * C[0] + M[4] * C[1] + M[8] * C[2] + M[12], y = M[1] * C[0] + M[5] * C[1] + M[9] * C[2] + M[13], z = M[2] * C[0] + M[6] * C[1] + M[10] * C[2] + M[14];
    const r = m.R * Math.sqrt(Math.max(M[0] * M[0] + M[1] * M[1] + M[2] * M[2], M[4] * M[4] + M[5] * M[5] + M[6] * M[6], M[8] * M[8] + M[9] * M[9] + M[10] * M[10])) * 1.05 + 0.4 + this.hm * (Math.abs(V[4]) + Math.abs(V[6]));
    const vz = V[2] * x + V[6] * y + V[10] * z + V[14]; if (vz - r > 0) return true;
    const vx = V[0] * x + V[4] * y + V[8] * z + V[12], z1 = vz - r, z2 = Math.min(vz + r, 0), b1 = this.bx * z1 * z1, b2 = this.bx * z2 * z2, p = this.P[0], n = r * Math.sqrt(p * p + 1);
    return p * (vx + Math.min(b1, b2)) + vz > n || vz - p * (vx + Math.max(b1, b2)) > n;
  },
  bx: 0, hm: 12,
  draw(m, M, tint = ONE, tintE = ONE, emit = -1) {
    if (m.hacer) this.arma(m); if (!m.n || this.fuera(m, M)) return; const gl = this.gl, U = this.U; if (m.lo && M[14] < this.lodZ * Math.min(m.lk, this.lkMax)) { m = m.lo; if (m.hacer) this.arma(m); if (!m.n) return; } const bj = this.lodZ > -20; if (m.n > (bj ? 240 : 700) && M[14] < this.lodZ * (bj ? 1.8 : 2.3)) { if (m.lq) m = m.lq; else if (!this.pide) { this.pide = m; this.pideG = bj ? 1.9 : 1; } }   /* la versión lejana se arma entre cuadros, de a una */
    const ff = M[0] * (M[5] * M[10] - M[6] * M[9]) - M[4] * (M[1] * M[10] - M[2] * M[9]) + M[8] * (M[1] * M[6] - M[2] * M[5]) < 0; if (ff !== this._ff) { gl.frontFace(ff ? gl.CW : gl.CCW); this._ff = ff; }   /* los modelos en espejo también reciben bien la luz */
    if (this.last !== m) {
      gl.bindBuffer(gl.ARRAY_BUFFER, m.b);
      gl.vertexAttribPointer(this.A[0], 3, gl.FLOAT, false, 28, 0);
      if (this.A[1] >= 0) gl.vertexAttribPointer(this.A[1], 3, gl.BYTE, true, 28, 12);
      if (this.A[2] >= 0) gl.vertexAttribPointer(this.A[2], 4, gl.UNSIGNED_SHORT, true, 28, 16);
      if (this.A[3] >= 0) gl.vertexAttribPointer(this.A[3], 2, gl.UNSIGNED_SHORT, true, 28, 24);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.ib); this.last = m;
    }
    if (this._tint !== tint) { gl.uniform3fv(U.uTint, tint); this._tint = tint; }
    if (this._tintE !== tintE) { gl.uniform3fv(U.uTintE, tintE); this._tintE = tintE; }
    const e = emit < 0 ? this.emit : emit; if (e !== this._e) { gl.uniform1f(U.uEmit, e); this._e = e; }
    gl.uniformMatrix4fv(U.uM, false, M);
    gl.drawElements(gl.TRIANGLES, m.n, m.p.q > 65535 ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT, 0); this.draws++; this.tris += m.n / 3;
  },
  blend(on, alpha = 1) {
    const gl = this.gl;
    if (on) { gl.enable(gl.BLEND); gl.depthMask(false); gl.uniform1f(this.U.uCut, 0.01); }
    else { gl.disable(gl.BLEND); gl.depthMask(true); gl.uniform1f(this.U.uCut, 0.5); }
    gl.uniform1f(this.U.uAlpha, alpha);
  }
};
