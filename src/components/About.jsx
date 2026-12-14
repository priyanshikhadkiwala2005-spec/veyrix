import { useRef } from 'react';
import { asset, useCanvas } from '../lib.js';

const NODES = ['Wallet', 'Smart contract', 'BNB chain', 'Transactions', 'Network', 'Dashboard'];
const EDGES = [[0,1],[0,2],[0,4],[0,5],[1,2],[1,3],[1,5],[2,3],[2,4],[3,4],[3,5],[4,5]];
const CUBE = [...Array(8)].map((_, i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
const FACES = [[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]];

const rotate = ([x, y, z], yaw, pitch) => {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw), z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  return [x1, y * Math.cos(pitch) - z1 * Math.sin(pitch), y * Math.sin(pitch) + z1 * Math.cos(pitch)];
};

/* 3D ecosystem: beech me contract core, chaaron taraf network nodes */
function Core() {
  const drag = useRef({ yaw: 0.5, on: false, x: 0 });
  const ref = useCanvas((ctx, w, h, t) => {
    const cx = w / 2, cy = h / 2, R = Math.min(w * 0.4, h * 0.41);
    const yaw = drag.current.yaw + t * 0.3, pitch = 0.42;
    const project = (p, s) => {
      const [x, y, z] = rotate(p, yaw, pitch), k = 3.4 / (3.4 - z);
      return [cx + x * s * k, cy - y * s * k, z, k];
    };

    const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.3);
    glow.addColorStop(0, 'rgba(10,92,255,.5)'); glow.addColorStop(1, 'rgba(10,92,255,0)');
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);

    const nodes = NODES.map((name, i) => {
      const a = (i / NODES.length) * Math.PI * 2;
      const [x, y, z, k] = project([Math.cos(a), i % 2 ? 0.55 : -0.55, Math.sin(a)], R);
      return { name, x, y, z, k };
    });

    const link = (a, b, n, strong) => {
      ctx.strokeStyle = strong ? 'rgba(25,211,255,.55)' : 'rgba(60,140,255,.24)';
      ctx.lineWidth = strong ? 1.4 : 1;
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      const f = (t * 0.4 + n * 0.19) % 1;
      ctx.fillStyle = '#bff2ff'; ctx.fillRect(a.x + (b.x - a.x) * f - 2.5, a.y + (b.y - a.y) * f - 2.5, 5, 5);
    };
    EDGES.forEach(([a, b], n) => link(nodes[a], nodes[b], n, false));

    const core = () => {
      const pts = CUBE.map((p) => project(p, R * 0.3));
      FACES.map((f) => ({ f, z: f.reduce((s, i) => s + pts[i][2], 0) })).sort((a, b) => a.z - b.z).forEach(({ f, z }) => {
        ctx.beginPath(); f.forEach((i, n) => (n ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]))); ctx.closePath();
        ctx.fillStyle = `rgba(10,${100 + z * 25},255,${0.34 + z * 0.05})`; ctx.fill();
        ctx.strokeStyle = '#19d3ff'; ctx.lineWidth = 1.6; ctx.stroke();
      });
    };

    const node = (p) => {
      link(p, { x: cx, y: cy }, NODES.indexOf(p.name) + 3, true);
      const fs = Math.max(11, Math.min(15, w / 36)) * (0.82 + p.k * 0.18);
      ctx.font = `700 ${fs}px VxDisplay, sans-serif`;
      const bw = ctx.measureText(p.name).width + fs * 1.6, bh = fs * 2.5;
      const x = Math.max(4, Math.min(w - bw - 4, p.x - bw / 2)), y = p.y - bh / 2;
      ctx.shadowColor = '#0a5cff'; ctx.shadowBlur = 18;
      ctx.fillStyle = p.z > 0 ? '#0a46c4' : '#07215a'; ctx.fillRect(x, y, bw, bh); ctx.shadowBlur = 0;
      ctx.strokeStyle = p.z > 0 ? '#19d3ff' : 'rgba(25,211,255,.45)'; ctx.lineWidth = 1; ctx.strokeRect(x, y, bw, bh);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(p.name, x + bw / 2, p.y + 1);
    };

    const sorted = [...nodes].sort((a, b) => a.z - b.z);
    sorted.filter((p) => p.z <= 0).forEach(node);
    core();
    sorted.filter((p) => p.z > 0).forEach(node);
  });

  const down = (e) => { drag.current.on = true; drag.current.x = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => { const d = drag.current; if (d.on) { d.yaw += (e.clientX - d.x) * 0.008; d.x = e.clientX; } };
  const up = () => { drag.current.on = false; };
  return (
    <div className="core" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <canvas ref={ref} role="img" aria-label="3D view of the Veyrix ecosystem: wallet, smart contract, BNB chain, transactions, network and dashboard connected to one core" />
      <img src={asset('v-mark.webp')} alt="" draggable="false" />
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap split">
        <Core />
        <div className="about-copy">
          <h2>Redefining the Decentralized Digital Ecosystem</h2>
          <p className="lead">Veyrix is a decentralized, smart contract-based platform built on BNB Smart Chain (BEP20). Designed to create a transparent and automated digital ecosystem, Veyrix combines blockchain technology with an intelligent network structure.</p>
          <p>Our platform focuses on decentralized operations, automated transactions, and transparent digital participation.</p>
        </div>
      </div>
    </section>
  );
}
