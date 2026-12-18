import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import occasions from '../data/occasions';

/* ------------------------------------------------------------------ */
/*  Real-time 3D liquid shapes (WebGL ray-marching, no extra library)  */
/* ------------------------------------------------------------------ */

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uKind;uniform float uSeed;uniform vec3 uBase;
float T;
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sdHeart(vec3 p){
  vec3 q=p*17.;q.y-=1.;
  float ani=pow(.5+.5*sin(6.2831*T*.55+q.y/25.),4.);
  q*=1.-.18*vec3(1.,.5,1.)*ani;q.y-=1.5*ani;
  float x=abs(q.x),y=q.y,z=q.z;
  y=4.+y*1.2-x*sqrt(max((20.-x)/15.,0.));
  z*=2.-y/15.;
  return (sqrt(x*x+y*y+z*z)-15.)/3./17.;
}
float mapH(vec3 p){
  vec3 q=p;
  q.xz*=rot(.5*sin(T*.4)+uMouse.x*.55);
  q.yz*=rot(uMouse.y*.3);
  float d=sdHeart(q);
  for(int i=0;i<4;i++){
    float fi=float(i);float a=T*.45+fi*1.5708;
    vec3 c=vec3(cos(a)*1.1,.5*sin(T*.7+fi*2.1),sin(a)*.75);
    d=smin(d,length(p-c)-(.1+.04*sin(T*1.3+fi*1.7)),.3);
  }
  return d;
}
float mapB(vec3 p){
  float d=1e3;float sd=uSeed;
  for(int i=0;i<5;i++){
    float fi=float(i);
    vec3 c=.48*vec3(sin(T*.42+fi*1.3+sd),cos(T*.35+fi*1.9+sd*2.),.6*sin(T*.28+fi*2.6+sd));
    d=smin(d,length(p-c)-(.34+.07*sin(T*.8+fi*2.3+sd)),.42);
  }
  return d;
}
float map(vec3 p){return uKind<.5?mapH(p):mapB(p);}
vec3 nrm(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){
  T=uTime;
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/(.5*min(uRes.x,uRes.y))*.88;
  vec3 ro=vec3(0.,0.,3.6),rd=normalize(vec3(uv,-2.6));
  float t=0.,md=1e3;bool hit=false;
  for(int i=0;i<84;i++){
    float d=map(ro+rd*t);md=min(md,d);
    if(d<.0012){hit=true;break;}
    t+=d;if(t>6.)break;
  }
  if(!hit){float g=exp(-md*9.)*.3;gl_FragColor=vec4(uBase*g,g);return;}
  vec3 p=ro+rd*t,n=nrm(p),v=-rd;
  float fr=pow(1.-max(dot(n,v),0.),3.);
  vec3 c0=mix(uBase*.62,mix(uBase,vec3(1.,.97,.92),.35),n.y*.5+.5);
  vec3 ir=.5+.5*cos(6.2831*(vec3(0.,.1,.2)+fr*1.1+n.y*.25+T*.03));
  vec3 l1=normalize(vec3(-.6,.8,.7)),l2=normalize(vec3(.9,-.3,.4));
  float df=max(dot(n,l1),0.),df2=max(dot(n,l2),0.);
  float sp=pow(max(dot(n,normalize(l1+v)),0.),90.);
  float sp2=pow(max(dot(n,normalize(l2+v)),0.),36.)*.4;
  vec3 r=reflect(rd,n);
  vec3 env=mix(vec3(.55,.3,.24),vec3(1.,.96,.9),smoothstep(-.3,1.,r.y))+vec3(1.,.8,.6)*pow(max(r.x,0.),5.)*.5;
  vec3 col=c0*(.42+.72*df)+vec3(1.,.72,.55)*df2*.3;
  col=mix(col,env,.14+.5*fr);
  col+=ir*fr*.22;
  col+=vec3(1.)*sp*1.3+vec3(1.,.9,.8)*sp2;
  col=col/(1.+col*.12);
  gl_FragColor=vec4(col,1.);
}`;

function LiquidShape({ kind = 0, seed = 0, color = [0.96, 0.5, 0.46], reduceMotion, fallback }) {
  const canvasRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let gl = null;
    try {
      gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    } catch (e) {
      gl = null;
    }
    if (!gl) {
      setFailed(true);
      return undefined;
    }

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
        console.warn('[LiquidShape]', gl.getShaderInfoLog(s));
        return null;
      }
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    if (!vs || !fs) {
      setFailed(true);
      return undefined;
    }
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return undefined;
    }
    gl.useProgram(program);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aLoc = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(aLoc);
    gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

    const u = {};
    ['uRes', 'uTime', 'uMouse', 'uKind', 'uSeed', 'uBase'].forEach((n) => {
      u[n] = gl.getUniformLocation(program, n);
    });
    gl.uniform1f(u.uKind, kind);
    gl.uniform1f(u.uSeed, seed);
    gl.uniform3fv(u.uBase, color);

    const mouse = [0, 0];
    const target = [0, 0];
    const onMove = (e) => {
      target[0] = (e.clientX / window.innerWidth) * 2 - 1;
      target[1] = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let raf = 0;
    let visible = true;
    const t0 = performance.now();

    const draw = (now) => {
      raf = 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      const ease = reduceMotion ? 1 : 0.05;
      mouse[0] += (target[0] - mouse[0]) * ease;
      mouse[1] += (target[1] - mouse[1]) * ease;

      gl.uniform2f(u.uRes, w, h);
      gl.uniform1f(u.uTime, reduceMotion ? 2.2 : (now - t0) / 1000);
      gl.uniform2f(u.uMouse, reduceMotion ? 0 : mouse[0], reduceMotion ? 0 : mouse[1]);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      if (!reduceMotion && visible) raf = requestAnimationFrame(draw);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    // Only animate while on screen; redraw once on resize when motion is reduced.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(kick);
    ro.observe(canvas);
    kick();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      const lose = gl.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
    };
    // color is a constant per instance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, seed, reduceMotion]);

  if (failed) return fallback || null;
  return <canvas ref={canvasRef} className="bd-canvas" aria-hidden="true" />;
}

const FallbackHeart = () => (
  <svg className="bd-fallback" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="bd-heart-grad" cx="35%" cy="30%" r="75%">
        <stop offset="0" stopColor="#fff1e8" />
        <stop offset=".35" stopColor="#f2877a" />
        <stop offset=".8" stopColor="#c4533b" />
        <stop offset="1" stopColor="#7a2c20" />
      </radialGradient>
    </defs>
    <path
      d="M50 88S10 63 10 36c0-13 10-23 22-23 8 0 14 4 18 11 4-7 10-11 18-11 12 0 22 10 22 23 0 27-40 52-40 52z"
      fill="url(#bd-heart-grad)"
    />
    <ellipse cx="32" cy="30" rx="10" ry="6" fill="#fff" opacity=".6" transform="rotate(-30 32 30)" />
  </svg>
);

/* ------------------------------------------------------------------ */
/*  Styles: soft, warm, self-contained                                */
/* ------------------------------------------------------------------ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Nunito:wght@400;600;700&display=swap');

.bd-home{--bd-ink:#3d2520;--bd-muted:#7a5a50;--bd-accent:#a8462f;position:relative;min-height:100vh;overflow:hidden;background:#fbf1e6;color:var(--bd-ink);font-family:'Nunito',system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.bd-home *{box-sizing:border-box}

.bd-aura{position:absolute;inset:0;pointer-events:none;filter:blur(70px)}
.bd-aura span{position:absolute;border-radius:50%;animation:bd-drift 22s ease-in-out infinite}
.bd-aura span:nth-child(1){left:-12%;top:-10%;width:640px;height:580px;background:radial-gradient(circle,#ffc4a8,rgba(255,196,168,0) 70%)}
.bd-aura span:nth-child(2){right:-10%;top:4%;width:780px;height:720px;background:radial-gradient(circle,#f9c3cc,rgba(249,195,204,0) 70%);animation-delay:-8s}
.bd-aura span:nth-child(3){left:28%;top:52%;width:720px;height:580px;background:radial-gradient(circle,#ffe1ad,rgba(255,225,173,0) 70%);animation-delay:-13s}
.bd-aura span:nth-child(4){right:-4%;bottom:-12%;width:620px;height:620px;background:radial-gradient(circle,#f6b496,rgba(246,180,150,0) 70%);opacity:.8;animation-delay:-4s}

.bd-motes{position:absolute;inset:0;pointer-events:none}
.bd-motes span{position:absolute;border-radius:50%;background:#e39a6f;animation:bd-float 9s ease-in-out infinite}

.bd-inner{position:relative;z-index:1;max-width:1200px;margin:0 auto;padding:clamp(32px,6vw,80px) clamp(20px,4vw,40px) 110px}

.bd-hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(24px,4vw,56px);align-items:center}
.bd-kicker{margin:0 0 18px;font-size:13px;font-weight:700;letter-spacing:.32em;text-transform:uppercase;color:var(--bd-accent)}
.bd-title{margin:0;font-family:'Fraunces',Georgia,serif;font-optical-sizing:auto;font-weight:400;font-size:clamp(52px,7.4vw,106px);line-height:.95;letter-spacing:-.03em;color:var(--bd-ink)}
.bd-title em{font-style:italic;font-weight:300;color:#bf563e}
.bd-sub{margin:22px 0 0;max-width:440px;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:300;font-size:clamp(20px,2vw,24px);line-height:1.45;color:var(--bd-muted)}

.bd-feature{margin-top:40px;max-width:520px;padding:32px 34px 34px;border-radius:32px;background:rgba(255,250,244,.62);border:1px solid rgba(255,255,255,.9);-webkit-backdrop-filter:blur(22px) saturate(140%);backdrop-filter:blur(22px) saturate(140%);box-shadow:0 34px 64px -30px rgba(150,80,50,.4),inset 0 1px 0 rgba(255,255,255,.95)}
.bd-feature-top{display:flex;flex-wrap:wrap;align-items:center;gap:12px}
.bd-badge{padding:7px 14px;border-radius:999px;background:linear-gradient(135deg,#c4533b,#a33a28);color:#fff8f2;font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase;box-shadow:0 6px 16px -6px rgba(163,58,40,.6)}
.bd-date{font-size:13px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--bd-muted)}
.bd-feature-title{margin:18px 0 0;font-family:'Fraunces',Georgia,serif;font-weight:500;font-size:clamp(36px,4vw,52px);line-height:1.02;letter-spacing:-.02em;color:var(--bd-ink)}
.bd-blurb{margin:14px 0 0;font-family:'Fraunces',Georgia,serif;font-style:italic;font-weight:300;font-size:20px;line-height:1.5;color:var(--bd-muted);text-wrap:balance}
.bd-cta{margin-top:26px;display:inline-flex;align-items:center;gap:12px;min-height:54px;padding:0 30px;border:0;border-radius:999px;cursor:pointer;font:700 16px/1 'Nunito',system-ui,sans-serif;letter-spacing:.02em;color:#fff8f2;background:linear-gradient(135deg,#c4533b,#a33a28);box-shadow:0 16px 32px -14px rgba(163,58,40,.7),inset 0 1px 0 rgba(255,255,255,.35)}
.bd-cta-heart{font-size:15px}
.bd-cta:focus-visible,.bd-past-item:focus-visible{outline:3px solid #e39a6f;outline-offset:3px}

.bd-stage{position:relative;width:100%;max-width:580px;aspect-ratio:1/1;justify-self:center}
.bd-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.bd-fallback{position:absolute;inset:14%;width:72%;height:72%;filter:drop-shadow(0 30px 40px rgba(163,58,40,.3));animation:bd-bob 6s ease-in-out infinite}
.bd-fallback-blob{position:absolute;inset:18%;border-radius:50%;background:radial-gradient(circle at 32% 28%,#fff6ec,#ffc9a6 30%,#f0936f 75%,#b9573d);animation:bd-bob 7s ease-in-out infinite}

.bd-past{position:relative;max-width:820px;margin:clamp(72px,10vw,128px) auto 0}
.bd-past-label{margin:0 0 24px;text-align:center;font-family:'Fraunces',Georgia,serif;font-weight:400;font-style:italic;font-size:clamp(30px,3.4vw,40px);color:var(--bd-ink)}
.bd-past-list{display:flex;flex-direction:column;gap:14px}
.bd-past-item{width:100%;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px 20px;padding:22px 28px;border-radius:26px;border:1px solid rgba(255,255,255,.9);background:rgba(255,250,244,.58);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);box-shadow:0 22px 44px -26px rgba(150,80,50,.45);cursor:pointer;text-align:left;font:inherit;color:inherit;transition:transform .3s ease,background .3s ease}
.bd-past-item:hover{transform:translateY(-3px);background:rgba(255,252,248,.85)}
.bd-past-text{display:flex;flex-direction:column;gap:4px}
.bd-past-eyebrow{font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--bd-accent)}
.bd-past-title{font-family:'Fraunces',Georgia,serif;font-size:clamp(24px,2.6vw,30px);font-weight:500;letter-spacing:-.01em;color:var(--bd-ink)}
.bd-past-go{font-weight:700;color:var(--bd-accent)}

.bd-blob{position:absolute;pointer-events:none;aspect-ratio:1/1}
.bd-blob-a{right:calc(100% + 10px);top:-30px;width:260px}
.bd-blob-b{left:calc(100% + 10px);top:90px;width:220px}

@keyframes bd-drift{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(50px,-36px) scale(1.1)}}
@keyframes bd-float{0%,100%{transform:translateY(0);opacity:.35}50%{transform:translateY(-16px);opacity:.75}}
@keyframes bd-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-16px)}}

@media (max-width:1360px){.bd-blob{display:none}}
@media (max-width:900px){
  .bd-hero{grid-template-columns:1fr}
  .bd-stage{order:-1;max-width:340px}
  .bd-feature{margin-top:32px}
}
@media (prefers-reduced-motion:reduce){
  .bd-aura span,.bd-motes span,.bd-fallback,.bd-fallback-blob{animation:none}
  .bd-past-item{transition:none}
  .bd-past-item:hover{transform:none}
}
`;

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

const HEART = [0.95, 0.5, 0.45]; // soft coral-rose
const PEACH = [1.0, 0.74, 0.56];
const BUTTER = [1.0, 0.84, 0.58];

const HomePage = ({ onOpen }) => {
  const reduceMotion = useReducedMotion();
  const [featured, ...past] = occasions;

  const motes = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 3 + Math.random() * 5,
        delay: Math.random() * 9
      })),
    []
  );

  const rise = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }
        };

  if (!featured) return null;

  return (
    <main className="bd-home">
      <style>{CSS}</style>

      <div className="bd-aura" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="bd-motes" aria-hidden="true">
        {motes.map((m) => (
          <span
            key={m.id}
            style={{ left: m.left, top: m.top, width: m.size, height: m.size, animationDelay: `${m.delay}s` }}
          />
        ))}
      </div>

      <div className="bd-inner">
        <section className="bd-hero">
          <div>
            <motion.p className="bd-kicker" {...rise(0.1)}>For Chhavi</motion.p>
            <motion.h1 className="bd-title" {...rise(0.25)}>
              Our <em>Little</em> Book of Days
            </motion.h1>
            <motion.p className="bd-sub" {...rise(0.4)}>
              A new page for every day worth remembering.
            </motion.p>

            <motion.article className="bd-feature" {...rise(0.65)}>
              <div className="bd-feature-top">
                <span className="bd-badge">New today</span>
                <span className="bd-date">{featured.date}</span>
              </div>
              <h2 className="bd-feature-title">{featured.title}</h2>
              <p className="bd-blurb">{featured.blurb}</p>
              <motion.button
                type="button"
                className="bd-cta"
                onClick={() => onOpen(featured.id)}
                whileHover={reduceMotion ? undefined : { scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>{featured.cta}</span>
                <span className="bd-cta-heart" aria-hidden="true">♥</span>
              </motion.button>
            </motion.article>
          </div>

          <motion.div
            className="bd-stage"
            aria-hidden="true"
            {...(reduceMotion
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.85 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }
                })}
          >
            <LiquidShape kind={0} color={HEART} reduceMotion={reduceMotion} fallback={<FallbackHeart />} />
          </motion.div>
        </section>

        {past.length > 0 && (
          <motion.section className="bd-past" {...rise(0.9)}>
            <div className="bd-blob bd-blob-a" aria-hidden="true">
              <LiquidShape kind={1} seed={1.7} color={PEACH} reduceMotion={reduceMotion} fallback={<div className="bd-fallback-blob" />} />
            </div>
            <div className="bd-blob bd-blob-b" aria-hidden="true">
              <LiquidShape kind={1} seed={4.2} color={BUTTER} reduceMotion={reduceMotion} fallback={<div className="bd-fallback-blob" />} />
            </div>

            <h3 className="bd-past-label">Earlier chapters</h3>
            <div className="bd-past-list">
              {past.map((o) => (
                <button key={o.id} type="button" className="bd-past-item" onClick={() => onOpen(o.id)}>
                  <span className="bd-past-text">
                    <span className="bd-past-eyebrow">{o.eyebrow} · {o.date}</span>
                    <span className="bd-past-title">{o.title}</span>
                  </span>
                  <span className="bd-past-go">{o.cta} →</span>
                </button>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </main>
  );
};

export default HomePage;
