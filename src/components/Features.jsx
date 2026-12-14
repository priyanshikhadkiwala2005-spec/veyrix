import { useCanvas } from '../lib.js';
import { WalletButton } from '../wallet.jsx';

function NetworkTree() {
  const ref = useCanvas((ctx, w, h, t) => {
    const levels = [1, 3, 6, 12];
    const s = w < 400 ? Math.max(0.65, w / 400) : 1;
    const wobble = 4 * s;
    const pos = levels.map((n, l) => Array.from({ length: n }, (_, i) => [
      (w * (i + 0.5)) / n + Math.sin(t * 0.9 + i * 2 + l) * wobble,
      h * (w < 400 ? 0.13 + l * 0.25 : 0.1 + l * 0.27) + Math.cos(t * 1.1 + i + l * 3) * wobble,
    ]));
    for (let l = 1; l < levels.length; l++) pos[l].forEach(([x, y], i) => {
      const [px, py] = pos[l - 1][Math.floor((i * levels[l - 1]) / levels[l])];
      ctx.strokeStyle = 'rgba(25,150,255,.35)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      const k = (t * 0.35 + i * 0.137 + l * 0.29) % 1;
      ctx.fillStyle = '#8ceaff'; ctx.beginPath(); ctx.arc(px + (x - px) * k, py + (y - py) * k, 2.2 * s, 0, 7); ctx.fill();
    });
    pos.forEach((row, l) => row.forEach(([x, y]) => {
      const r = [17, 11, 8, 5.5][l] * s;
      ctx.shadowColor = '#19d3ff'; ctx.shadowBlur = 16 * s;
      const g = ctx.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r);
      g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#19d3ff'); g.addColorStop(1, '#0a45d8');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }));
  });
  return <canvas ref={ref} className="tree" aria-hidden="true" />;
}

const Cube = () => (
  <div className="cube-box" aria-hidden="true"><div className="cube">{['BNB', 'BEP20', 'BNB', 'BEP20', '', ''].map((t, i) => <span key={i}>{t}</span>)}</div></div>
);
const Contract = () => (
  <ol className="flow" aria-hidden="true"><li>Request</li><li>Contract checks rules</li><li>Recorded on chain</li></ol>
);
const Orbits = () => (
  <div className="orbits" aria-hidden="true"><b />{[0, 1, 2].map((i) => <span key={i}><i /></span>)}</div>
);
const Ledger = () => (
  <div className="ledger" aria-hidden="true">
    <div>{[...Array(2)].flatMap((_, k) => ['a91f', '3c07', 'e5b2', '7d4a', '18ce'].map((h) => <p key={k + h}><code>0x{h}…sample</code><span>Confirmed</span></p>))}</div>
  </div>
);

const FEATURES = [
  ['wide tall', 'Referral Network', 'A structured multi-level network designed to connect members across the ecosystem.', <NetworkTree />],
  ['', 'Blockchain Powered', 'Built on BNB Smart Chain technology for decentralized blockchain interactions.', <Cube />],
  ['', 'Smart Contract Automation', 'Automated platform operations powered by smart contract functionality.', <Contract />],
  ['', 'Decentralized Network', 'A structured digital ecosystem designed around decentralized technology.', <Orbits />],
  ['', 'Secure Wallet Connectivity', 'Connect your compatible digital wallet to interact with the platform.', <div className="wallet-demo"><WalletButton className="btn primary" /></div>],
  ['', 'Transparent Transactions', 'Access transaction records and monitor blockchain activities.', <Ledger />],
];

export default function Features() {
  const tilt = (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 6}deg`);
    el.style.setProperty('--gx', `${x * 100}%`); el.style.setProperty('--gy', `${y * 100}%`);
  };
  const reset = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg'); };
  return (
    <section id="features" className="section">
      <div className="wrap">
        <h2 className="center">Our Core Features</h2>
        <div className="bento">
          {FEATURES.map(([cls, title, text, visual]) => (
            <article key={title} className={`card ${cls}`} onPointerMove={tilt} onPointerLeave={reset}>
              <div className="card-visual">{visual}</div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
