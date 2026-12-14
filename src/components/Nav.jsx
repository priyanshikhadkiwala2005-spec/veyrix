import { useEffect, useState } from 'react';
import { asset, go } from '../lib.js';
import { WalletButton } from '../wallet.jsx';

export const LINKS = [['about', 'About Us'], ['features', 'Features'], ['technology', 'Technology'], ['how', 'How It Works'], ['faq', 'FAQ']];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 24);
      setP(window.scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    };
    const esc = (e) => e.key === 'Escape' && setOpen(false);
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('keydown', esc);
    return () => { removeEventListener('scroll', on); removeEventListener('keydown', esc); };
  }, []);
  const nav = (id) => (e) => { setOpen(false); go(id)(e); };
  return (
    <header className={`nav${solid || open ? ' solid' : ''}`}>
      <div className="wrap nav-row">
        <a href="#top" className="brand" onClick={nav('top')} aria-label="Veyrix home">
          <img src={asset('v-mark.webp')} alt="" className="brand-v" />
          <img src={asset('wordmark.webp')} alt="Veyrix" className="brand-word" />
        </a>
        <nav className={`nav-links${open ? ' open' : ''}`} aria-label="Main">
          {LINKS.map(([id, t]) => <a key={id} href={`#${id}`} onClick={nav(id)}>{t}</a>)}
        </nav>
        <WalletButton className="btn primary small" />
        <button className={`burger${open ? ' open' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu"><i /><i /><i /></button>
      </div>
      <div className="progress" style={{ transform: `scaleX(${p})` }} />
    </header>
  );
}
