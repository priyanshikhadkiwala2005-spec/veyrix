import { asset, go, useCanvas } from '../lib.js';
import { drawPlatform } from '../globe.js';
import { WalletButton } from '../wallet.jsx';
import { LINKS } from './Nav.jsx';

export function Vision() {
  return (
    <section className="section vision">
      <div className="floor" aria-hidden="true" />
      <div className="wrap narrow center">
        <h2>Building the Future Through Decentralization</h2>
        <p className="lead">At Veyrix, we believe blockchain technology can transform how digital ecosystems operate.</p>
        <p>Our vision is to build a transparent, automated, and accessible decentralized environment that brings together smart contracts, blockchain infrastructure, and digital connectivity.</p>
        <p>We are focused on creating a technology-driven ecosystem for the evolving decentralized world.</p>
      </div>
    </section>
  );
}

const QA = [
  ['What is Veyrix?', 'Veyrix is a decentralized smart contract-based platform designed to operate on BNB Smart Chain.'],
  ['Which blockchain network does Veyrix use?', 'Veyrix is built on BNB Smart Chain and follows the BEP20 token standard.'],
  ['How can I access the platform?', 'Users can access the platform through a compatible digital wallet.'],
  ['Does Veyrix use smart contracts?', 'Yes. The platform is designed around smart contract-based operations.'],
  ['Can I monitor my platform activity?', 'Yes. The member dashboard is designed to provide account information, network activity, and transaction records.'],
];

export function Faq() {
  return (
    <section id="faq" className="section">
      <div className="wrap narrow">
        <h2 className="center">Frequently Asked Questions</h2>
        {QA.map(([q, a], i) => (
          <details key={q} name="faq" open={i === 0}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Cta() {
  const rings = useCanvas((ctx, w, h, t) => drawPlatform(ctx, w / 2, h * 0.8, Math.min(w * 0.36, 380), t));
  return (
    <section className="section cta">
      <canvas ref={rings} aria-hidden="true" />
      <div className="wrap narrow center">
        <img src={asset('logo-full.webp')} alt="Veyrix logo" className="cta-logo" loading="lazy" />
        <h2>Step Into the World of Decentralized Technology</h2>
        <p className="lead">Discover a blockchain-powered ecosystem designed around transparency, automation, and decentralized innovation.</p>
        <div className="actions">
          <a href="#top" className="btn primary" onClick={go('top')}>Explore Veyrix Today</a>
          <WalletButton />
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap foot">
        <div>
          <img src={asset('wordmark.webp')} alt="Veyrix" className="foot-word" />
          <p>Empowering a Decentralized Digital Future.</p>
        </div>
        <nav aria-label="Quick links">
          <h3>Quick Links</h3>
          {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={go(id)}>{t}</a>)}
        </nav>
      </div>
      <div className="wrap legal">
        <p>Digital assets carry risk, including loss of the full amount. Nothing on this page is financial advice or a promise of returns. Check the laws where you live before taking part.</p>
        <p>© 2026 VEYRIX. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
