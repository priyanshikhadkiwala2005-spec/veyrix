import { useMemo, useRef } from 'react';
import { asset, go, useCanvas } from '../lib.js';
import { drawGlobe, drawOrbit, drawPlatform } from '../globe.js';
import { WalletButton } from '../wallet.jsx';

const SPECS = [['Network', 'BNB Smart Chain'], ['Token standard', 'BEP20'], ['Architecture', 'Smart contract based'], ['Payments', 'Stablecoin'], ['Verification', 'On-chain']];

export default function Hero() {
  const stage = useRef(null);
  const drag = useRef({ yaw: -1.1, pitch: 0.28, on: false, x: 0, y: 0, last: 0 });
  const stars = useMemo(() => Array.from({ length: 110 }, (_, i) => [(i * 0.618034) % 1, (i * 0.754877) % 1, 0.4 + ((i * 7) % 10) / 9]), []);

  const sky = useCanvas((ctx, w, h, t) => {
    for (const [x, y, s] of stars) {
      ctx.fillStyle = `rgba(150,205,255,${0.15 + 0.45 * Math.abs(Math.sin(t * s + x * 20))})`;
      ctx.fillRect(x * w, (y * h - t * s * 6 + h * 40) % h, s * 1.6, s * 1.6);
    }
  });
  const geo = (w) => [w / 2, w * 0.45, w * 0.33];
  const back = useCanvas((ctx, w, h, t) => {
    const d = drag.current, [cx, cy, R] = geo(w);
    if (!d.on) d.yaw += Math.max(0, t - d.last) * 0.14;
    d.last = t;
    drawPlatform(ctx, cx, h * 0.9, R * 1.05, t);
    drawOrbit(ctx, cx, cy, R, t, false);
    drawGlobe(ctx, cx, cy, R, t, d.yaw, d.pitch);
  });
  const front = useCanvas((ctx, w, h, t) => { const [cx, cy, R] = geo(w); drawOrbit(ctx, cx, cy, R, t, true); });

  const down = (e) => { Object.assign(drag.current, { on: true, x: e.clientX, y: e.clientY }); e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => {
    const d = drag.current;
    if (d.on) {
      d.yaw += (e.clientX - d.x) * 0.006;
      d.pitch = Math.max(-0.6, Math.min(0.8, d.pitch + (e.clientY - d.y) * 0.004));
      d.x = e.clientX; d.y = e.clientY;
    }
    if (e.pointerType === 'mouse') {
      const r = stage.current.getBoundingClientRect();
      stage.current.style.setProperty('--mx', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      stage.current.style.setProperty('--my', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    }
  };
  const up = () => { drag.current.on = false; };

  return (
    <section className="hero" id="top">
      <canvas ref={sky} className="sky" aria-hidden="true" />
      <div className="floor" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <h1>Empowering the Future of Decentralized Finance</h1>
          <p className="lead">Experience the power of blockchain technology with Veyrix. A decentralized ecosystem built to bring transparency, automation, and seamless digital interactions through smart contract technology.</p>
          <div className="actions">
            <a href="#features" className="btn primary" onClick={go('features')}>Explore Ecosystem</a>
            <WalletButton />
          </div>
        </div>
        <div className="stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
          role="img" aria-label="Rotating 3D globe with the Veyrix V emblem and orbit ring">
          <canvas ref={back} />
          <img src={asset('v-mark.webp')} alt="" className="stage-v" draggable="false" />
          <canvas ref={front} className="front" />
          <img src={asset('wordmark.webp')} alt="" className="stage-word" draggable="false" />
        </div>
      </div>
      <dl className="wrap specs">
        {SPECS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  );
}
