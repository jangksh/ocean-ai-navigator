/* OCEAN AI 심벌 — 다섯 파도 고리
   하나의 파도(중심선 + 굵기)를 72도씩 돌려 고리를 만든다. 파도 하나 = 성향 하나(O C E A N, 위에서 시계방향).
   level(0~1)이 낮으면 파도가 가늘어진다. 외부 라이브러리 없음 (WebGL 1). */
{
const SPAN = 128, LEAN = .6, HEAD = .40, TAIL = .05, TAU = Math.PI * 2;
const INK = [[.008,.050,.185],[.012,.085,.780],[1,.095,.030],[.060,.480,.780],[.860,.930,.900]];

const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];

// 중심선: t=0 꼬리(안쪽, 앞) → t=1 머리(바깥쪽, 뒤)
function spine(i, t, lv) {
  const a = (90 - 72 * i - SPAN * (t - .5)) * Math.PI / 180;
  const r = 1 + LEAN * (t - .5) - (1 - lv) * .08;
  return [r * Math.cos(a), r * Math.sin(a), .30 * (.5 - t) + .10 * Math.sin(t * Math.PI)];
}
const ease = t => (t < .6 ? t : .6 + (t - .6) - (t - .6) ** 2 / .8) / .8;   // 머리 쪽 굵기가 매끈하게 멈추도록
const width = (t, lv) => (TAIL + (HEAD - TAIL) * ease(t)) * (.5 + .5 * lv);

function point(i, u, v, lv) {
  // u: -c..1+c 구간. 양 끝은 반구로 닫는다
  const cap = .16; let t = u, k = 1, push = 0;
  if (u < cap) { const q = (1 - u / cap) * Math.PI / 2; t = 0; k = Math.cos(q); push = -Math.sin(q); }
  else if (u > 1 - cap) { const q = (u - 1 + cap) / cap * Math.PI / 2; t = 1; k = Math.cos(q); push = Math.sin(q); }
  else t = (u - cap) / (1 - 2 * cap);
  const c = spine(i, t, lv), e = 1e-3, p = spine(i, t + e, lv), m = spine(i, t - e, lv);
  const d = norm([p[0]-m[0], p[1]-m[1], p[2]-m[2]]);
  const n = norm(cross([0,0,1], d)), b = cross(d, n), w = width(t, lv);
  const cu = Math.cos(v) * w * k, su = Math.sin(v) * w * k * .92;
  return [0,1,2].map(j => c[j] + d[j] * push * w + n[j] * cu + b[j] * su);
}

function build(small) {
  const SEG = small ? 76 : 110, RING = small ? 30 : 48;
  const one = { pos: [[], []], nor: [[], []], ao: [] };
  const near = [1, 4].flatMap(o => [...Array(24)].map((_, k) => [spine(o, k/23, 1), width(k/23, 1)]));
  for (let a = 0; a <= SEG; a++) for (let b = 0; b <= RING; b++) {
    const u = a / SEG, v = b / RING * TAU;
    [0, 1].forEach(lv => {
      const p = point(0, u, v, lv), e = 2e-3; let n;
      if (a === 0 || a === SEG) { const q = spine(0, a ? 1 : 0, lv), o = spine(0, a ? .999 : .001, lv); n = norm([0,1,2].map(j => q[j]-o[j])); }
      else { const pu = point(0, Math.min(.9999, u + e), v, lv), mu = point(0, Math.max(.0001, u - e), v, lv), pv = point(0, u, v + .02, lv), mv = point(0, u, v - .02, lv);
        n = norm(cross([0,1,2].map(j => pu[j]-mu[j]), [0,1,2].map(j => pv[j]-mv[j]))); }
      one.pos[lv].push(p); one.nor[lv].push(n);
      if (lv) { let m = 9; for (const [c, w] of near) m = Math.min(m, Math.hypot(p[0]-c[0], p[1]-c[1], p[2]-c[2]) - w); one.ao.push(Math.max(-.1, Math.min(.5, m))); }
    });
  }
  // 법선이 바깥을 향하는지 가운데 고리에서 확인
  const mid = Math.round(SEG/2), c = spine(0, .5, 1), k = mid * (RING+1), P = one.pos[1][k], M = one.nor[1][k];
  if ((P[0]-c[0])*M[0] + (P[1]-c[1])*M[1] < 0) one.nor.forEach(l => l.forEach((n, j) => { const r = Math.floor(j / (RING+1)); if (r && r < SEG) for (let t = 0; t < 3; t++) n[t] = -n[t]; }));
  const pos = [[], []], nor = [[], []], id = [], ao = [], idx = [];
  for (let i = 0; i < 5; i++) {
    const co = Math.cos(-TAU/5*i), si = Math.sin(-TAU/5*i), put = (to, v) => to.push(v[0]*co - v[1]*si, v[0]*si + v[1]*co, v[2]);
    one.pos[0].forEach((_, j) => { for (const lv of [0, 1]) { put(pos[lv], one.pos[lv][j]); put(nor[lv], one.nor[lv][j]); } id.push(i); ao.push(one.ao[j]); });
    for (let a = 0; a < SEG; a++) for (let b = 0; b < RING; b++) { const s = (i*(SEG+1) + a) * (RING+1) + b, r = s + RING + 1; idx.push(s, r, s+1, s+1, r, r+1); }
  }
  return { pos, nor, id, ao, idx };
}

const VS = `
attribute vec3 p0,p1,n0,n1; attribute float id,ao;
uniform float lv[5]; uniform vec4 off[5]; uniform mat3 rot; uniform vec3 place; uniform float scale,aspect;
varying vec3 N,V; varying float I,A,L;
void main(){
  int k=int(id+.5); float l=0.; vec4 o=vec4(0.);
  for(int i=0;i<5;i++) if(i==k){l=lv[i];o=off[i];}
  vec3 p=mix(p0,p1,l), n=normalize(mix(n0,n1,l));
  float c=cos(o.w), s=sin(o.w); p.xy=mat2(c,s,-s,c)*p.xy; n.xy=mat2(c,s,-s,c)*n.xy;
  p=rot*(p+o.xyz); N=rot*n; I=id; A=ao+length(o.xyz)*1.2+(1.-l)*.12; L=l;
  p*=scale; vec3 e=vec3(p.xy,p.z-6.); V=normalize(-vec3(e.xy,e.z));
  float w=-e.z/6.;
  gl_Position=vec4((p.x+place.x*w)/aspect,p.y+place.y*w,-p.z*.08*w,w);
}`;
const FS = `
precision highp float; varying vec3 N,V; varying float I,A,L;
uniform vec3 ink[5]; uniform vec3 ground; uniform float dim[5]; uniform float alpha;
float box(vec2 p,vec2 c,vec2 s,float f){vec2 d=abs(p-c)-s;return smoothstep(f,-f,max(d.x,d.y));}
vec3 studio(vec3 r){
  vec3 c=mix(ground*.55,vec3(.92,.95,1.),smoothstep(-.35,.9,r.y));
  c=mix(c,ground*1.05,smoothstep(.0,-.8,r.y)*.7);
  if(r.z>-.2){ vec2 q=r.xy/(1.2+r.z);
    c+=vec3(1.,.985,.95)*9.*box(q,vec2(-.32,.44),vec2(.15,.07),.085);
    c+=vec3(.9,.96,1.)*2.6*box(q,vec2(.60,.05),vec2(.03,.30),.09);
  }
  return c;
}
void main(){
  vec3 n=normalize(N), v=normalize(V); if(dot(n,v)<0.) n=-n;
  vec3 c=vec3(0.); float d=0.; for(int i=0;i<5;i++) if(i==int(I+.5)){c=ink[i];d=dim[i];}
  vec3 l=normalize(vec3(-.45,.75,.62));
  float nl=dot(n,l), wrap=clamp((nl+.45)/1.45,0.,1.); wrap*=wrap;
  float ao=smoothstep(-.06,.30,A); ao=mix(.32,1.,ao);
  float nv=clamp(dot(n,v),0.,1.), fr=pow(1.-nv,5.);
  vec3 body=c*(.20+1.12*wrap)+c*c*.30*(1.-wrap);
  body+=ground*c*.55*clamp(-n.y*.6+.25,0.,1.);
  body+=mix(c,vec3(1.),.22)*pow(1.-nv,3.)*.26;
  vec3 e=studio(reflect(-v,n));
  float F=.034+.55*fr;
  vec3 o=body*ao+e*F*mix(.45,1.,ao);
  o=mix(o,mix(ground,vec3(dot(o,vec3(.3,.6,.1))),.25),d);
  o=o*(1.+o*.18)/(1.+o*.26);
  gl_FragColor=vec4(pow(clamp(o,0.,1.),vec3(1./2.2))*alpha,alpha);
}`;
const SV = `attribute vec2 q; uniform vec3 place; uniform float scale,aspect; varying vec2 P; void main(){P=q*2.4; vec2 p=P*scale*vec2(1.,1.)+place.xy+vec2(.10,-.34)*scale; gl_Position=vec4(p.x/aspect,p.y,.95,1.);}`;
const SF = `precision mediump float; varying vec2 P; uniform float k,spin; uniform vec3 sh; void main(){ float r=length(P),a=atan(P.y,P.x)+spin; float d=abs(r-1.02-.10*cos(5.*a))-.10; float s=smoothstep(.62,-.12,d); gl_FragColor=vec4(sh,1.)*s*s*k; }`;

const lin = h => [1,3,5].map(i => Math.pow(parseInt(h.substr(i, 2), 16) / 255, 2.2));
const mat = (x, y, z) => { const [a,b,c,d,e,f] = [Math.cos(x),Math.sin(x),Math.cos(y),Math.sin(y),Math.cos(z),Math.sin(z)];
  return [c*e, b*d*e+a*f, -a*d*e+b*f, -c*f, -b*d*f+a*e, a*d*f+b*e, d, -b*c, a*c]; };

window.OceanMark = { create(canvas, opt = {}) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: !!opt.keep });
  if (!gl) return null;
  const prog = (v, f) => { const p = gl.createProgram(); [[v, 35633], [f, 35632]].forEach(([s, t]) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, 35713)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }); gl.linkProgram(p); return p; };
  const P = prog(VS, FS), S = prog(SV, SF), m = build(opt.small);
  const buf = (d, t = 34962) => { const b = gl.createBuffer(); gl.bindBuffer(t, b); gl.bufferData(t, d, 35044); return b; };
  const f = a => buf(new Float32Array(a));
  const at = [['p0', f(m.pos[0]), 3], ['p1', f(m.pos[1]), 3], ['n0', f(m.nor[0]), 3], ['n1', f(m.nor[1]), 3], ['id', f(m.id), 1], ['ao', f(m.ao), 1]];
  const ib = buf(new Uint16Array(m.idx), 34963), quad = f([-1,-1,1,-1,-1,1,1,1]);
  const U = (p, n) => p[n] || (p[n] = gl.getUniformLocation(p, n));
  const bind = (p, list) => { for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i); list.forEach(([n, b, s]) => { const l = gl.getAttribLocation(p, n); if (l < 0) return; gl.bindBuffer(34962, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, 5126, false, 0, 0); }); };
  const st = { x: 0, y: 0, scale: .5, rx: 0, ry: 0, rz: 0, lv: [1,1,1,1,1], off: [...Array(5)].map(() => [0,0,0,0]), dim: [0,0,0,0,0], ground: '#F6C9B8', shadow: .28, alpha: 1 };
  return { st, gl, draw() {
    const w = canvas.width, h = canvas.height, a = w / h; gl.viewport(0, 0, w, h);
    gl.clearColor(0,0,0,0); gl.clear(16640); if (st.alpha < .01) return;
    gl.enable(3042); gl.blendFunc(1, 771);
    const g = Array.isArray(st.ground) ? st.ground : lin(st.ground);
    if (st.shadow > .01) { gl.disable(2929); gl.useProgram(S); bind(S, [['q', quad, 2]]); gl.uniform3f(U(S,'place'), st.x, st.y, 0); gl.uniform1f(U(S,'scale'), st.scale); gl.uniform1f(U(S,'aspect'), a); gl.uniform1f(U(S,'k'), st.shadow * st.alpha); gl.uniform1f(U(S,'spin'), -st.rz + .3); gl.uniform3fv(U(S,'sh'), g.map(v => Math.pow(v * .10, 1/2.2))); gl.drawArrays(5, 0, 4); }
    gl.enable(2929); gl.useProgram(P); bind(P, at); gl.bindBuffer(34963, ib);
    gl.uniform1fv(U(P,'lv[0]'), st.lv); gl.uniform4fv(U(P,'off[0]'), st.off.flat()); gl.uniform1fv(U(P,'dim[0]'), st.dim); gl.uniform3fv(U(P,'ink[0]'), INK.flat());
    gl.uniformMatrix3fv(U(P,'rot'), false, mat(st.rx, st.ry, st.rz)); gl.uniform3f(U(P,'place'), st.x, st.y, 0); gl.uniform1f(U(P,'scale'), st.scale); gl.uniform1f(U(P,'aspect'), a); gl.uniform1f(U(P,'alpha'), st.alpha); gl.uniform3fv(U(P,'ground'), g);
    gl.drawElements(4, m.idx.length, 5123, 0);
  } };
} };
}
