import { useState } from 'react';
import { useScrollProgress } from '../lib.js';

const LAYERS = [
  ['Blockchain Network', 'BNB Smart Chain'],
  ['Token Standard', 'BEP20'],
  ['Architecture', 'Smart Contract Based'],
  ['Payment Method', 'Stablecoin'],
  ['Transaction System', 'On-Chain Verification'],
];

export default function Technology() {
  const [ref, p] = useScrollProgress(0.9, 0.3);
  const [hot, setHot] = useState(0);
  return (
    <section id="technology" className="section">
      <div className="wrap split">
        <div>
          <h2>Powered by Blockchain Innovation</h2>
          <p className="lead">Veyrix is developed around modern blockchain infrastructure to support decentralized platform operations.</p>
          <ul className="tech-list">
            {LAYERS.map(([k, v], i) => (
              <li key={k}>
                <button type="button" className={hot === i ? 'on' : ''} onClick={() => setHot(i)} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)}>
                  <span>{k}</span><strong>{v}</strong>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="stack" ref={ref} style={{ '--p': p }} aria-hidden="true">
          <div className="stack-3d">
            {LAYERS.map(([k, v], i) => <div key={k} className={`layer${hot === i ? ' on' : ''}`} style={{ '--i': i }}><span>{v}</span></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
