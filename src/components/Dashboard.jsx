import { useState } from 'react';
import { asset, useScrollProgress } from '../lib.js';

const TABS = ['Overview', 'Team network', 'Transactions', 'Withdrawals'];
const POINTS = ['Personal account overview', 'Referral and team network', 'Transaction history', 'Wallet balance information', 'Network activity tracking', 'Withdrawal management', 'Blockchain transaction records'];
const ROWS = [['Activation', '0x8f2a…demo', '12 Dec', 'Confirmed'], ['Network credit', '0x41bc…demo', '11 Dec', 'Confirmed'], ['Withdrawal', '0xd09e…demo', '09 Dec', 'Pending'], ['Network credit', '0x77a1…demo', '06 Dec', 'Confirmed']];

function Table({ rows }) {
  return (
    <table>
      <thead><tr><th>Type</th><th>Hash</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>{rows.map((r) => <tr key={r[1]}>{r.map((c, i) => <td key={i} className={i === 3 ? c.toLowerCase() : ''}>{c}</td>)}</tr>)}</tbody>
    </table>
  );
}

function Panel({ tab }) {
  if (tab === 'Overview') return (
    <>
      <div className="stats">
        <div><span>Wallet balance</span><b>250.00</b></div>
        <div><span>Team members</span><b>14</b></div>
        <div><span>Direct referrals</span><b>4</b></div>
      </div>
      <p className="chart-title">Network activity, last 12 weeks</p>
      <div className="bars">{[22, 30, 26, 41, 38, 52, 47, 60, 55, 71, 66, 82].map((v, i) => <i key={i} style={{ height: `${v}%`, animationDelay: `${i * 40}ms` }} />)}</div>
    </>
  );
  if (tab === 'Team network') return (
    <div className="levels">{[['Level 1', 4, 100], ['Level 2', 6, 70], ['Level 3', 4, 45]].map(([l, n, w]) => <div key={l}><span>{l}</span><em style={{ width: `${w}%` }} /><b>{n} members</b></div>)}</div>
  );
  if (tab === 'Transactions') return <Table rows={ROWS} />;
  return (
    <>
      <div className="stats"><div><span>Available</span><b>250.00</b></div><div><span>Pending</span><b>20.00</b></div></div>
      <Table rows={ROWS.filter((r) => r[0] === 'Withdrawal')} />
    </>
  );
}

export default function Dashboard() {
  const [tab, setTab] = useState(TABS[0]);
  const [ref, p] = useScrollProgress(0.95, 0.25);
  return (
    <section id="dashboard" className="section band">
      <div className="wrap">
        <h2 className="center">Your Entire Ecosystem in One Place</h2>
        <p className="lead center">Experience a streamlined dashboard designed to help members manage and monitor their platform activities.</p>
        <div className="screen-wrap" ref={ref}>
          <div className="screen" style={{ transform: `rotateX(${(1 - p) * 26}deg) scale(${0.92 + p * 0.08})` }}>
            <aside>
              <img src={asset('v-mark.webp')} alt="" />
              {TABS.map((t) => <button key={t} type="button" className={tab === t ? 'on' : ''} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}
            </aside>
            <div className="panel">
              <header><h3>{tab}</h3><span className="demo-tag">Preview with demo data</span></header>
              <div key={tab} className="panel-body"><Panel tab={tab} /></div>
            </div>
          </div>
        </div>
        <ul className="points">{POINTS.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
