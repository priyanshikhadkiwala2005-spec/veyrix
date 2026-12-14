import { useScrollProgress } from '../lib.js';

const STEPS = [
  ['Connect Your Wallet', 'Connect your compatible digital wallet to access the Veyrix ecosystem.'],
  ['Explore the Platform', "Discover the platform's decentralized features and available functionalities."],
  ['Smart Contract Processing', 'Blockchain-based smart contracts handle eligible platform operations.'],
  ['Track Your Activity', 'Monitor your account activity, network structure, and transaction history.'],
];

export default function HowItWorks() {
  const [ref, p] = useScrollProgress(0.85, 0.3);
  return (
    <section id="how" className="section band">
      <div className="wrap">
        <h2 className="center">How It Works</h2>
        <p className="sub center">Simple. Transparent. Decentralized.</p>
        <ol className="chain" ref={ref} style={{ '--p': p }}>
          {STEPS.map(([t, d], i) => (
            <li key={t} className={p >= i / 3.4 ? 'on' : ''}>
              <div className="block" aria-hidden="true"><span>{`0${i + 1}`}</span><i /><i /></div>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
