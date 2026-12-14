/* Dependency-free 3D globe: dotted world map, network arcs aur orbit ring (Canvas 2D). */

// Simplified continent outlines [longitude, latitude]
const LAND = [
  [[-168,66],[-156,71],[-128,70],[-105,73],[-82,73],[-62,60],[-55,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-84,30],[-90,29],[-97,26],[-97,19],[-88,21],[-84,11],[-78,8],[-85,10],[-105,20],[-110,23],[-117,32],[-124,40],[-124,48],[-135,58],[-152,59],[-165,54],[-158,58]],
  [[-78,8],[-72,12],[-60,10],[-50,0],[-35,-6],[-39,-17],[-48,-26],[-58,-38],[-65,-42],[-68,-55],[-74,-50],[-71,-30],[-70,-18],[-81,-5],[-79,2]],
  [[-17,21],[-10,32],[-6,36],[10,37],[11,34],[20,31],[32,31],[35,28],[43,12],[51,12],[40,-3],[40,-15],[35,-24],[28,-33],[18,-34],[12,-18],[9,-1],[9,4],[-8,4],[-17,12]],
  [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[8,58],[5,62],[15,69],[28,71],[40,67],[60,69],[75,73],[105,77],[140,73],[170,70],[180,66],[163,60],[156,51],[142,54],[135,44],[129,35],[122,39],[122,31],[120,22],[108,21],[109,12],[105,9],[100,13],[104,1],[98,8],[94,16],[90,22],[80,15],[77,8],[73,18],[67,25],[57,25],[51,30],[48,30],[56,24],[59,22],[52,17],[43,13],[35,28],[32,31],[36,36],[27,37],[23,37],[19,42],[13,45],[18,40],[12,42],[8,44],[3,43],[-1,37]],
  [[-5,50],[1,51],[-2,56],[-5,58],[-6,55],[-3,54]],
  [[-52,60],[-43,60],[-22,70],[-18,77],[-30,83],[-55,82],[-70,78],[-55,70]],
  [[113,-22],[122,-17],[130,-12],[137,-12],[142,-11],[146,-19],[153,-27],[150,-37],[140,-38],[131,-32],[115,-34]],
  [[130,31],[135,34],[140,35],[142,40],[145,44],[141,45],[139,37],[132,34]],
  [[95,5],[106,-6],[98,1]], [[109,1],[117,7],[119,1],[115,-4],[110,-3]], [[131,-1],[141,-3],[150,-10],[141,-9]],
  [[44,-13],[50,-15],[47,-25],[44,-22]], [[167,-46],[174,-41],[178,-38],[173,-35],[171,-42]],
];

const inside = (x, y, poly) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};

const RAD = Math.PI / 180;
const vec = (lon, lat) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];

const DOTS = [];
for (let lat = -56; lat <= 82; lat += 2.6) {
  const step = 2.6 / Math.max(0.25, Math.cos(lat * RAD));
  for (let lon = -180; lon < 180; lon += step) if (LAND.some((p) => inside(lon, lat, p))) DOTS.push(vec(lon, lat));
}

const CITIES = [[72.8,19],[77.2,28.6],[55.3,25.2],[103.8,1.3],[139.7,35.7],[-0.1,51.5],[-74,40.7],[-46.6,-23.5],[3.4,6.5],[151,-33.9],[-122,37.7],[37.6,55.7]].map(([a, b]) => vec(a, b));
const LINKS = [[0,2],[1,5],[2,8],[3,4],[0,3],[5,6],[6,7],[3,9],[6,10],[11,1],[4,10],[5,8]];

const slerp = (a, b, k) => {
  const o = Math.acos(Math.max(-1, Math.min(1, a[0]*b[0] + a[1]*b[1] + a[2]*b[2])));
  const s = Math.sin(o) || 1, p = Math.sin((1 - k) * o) / s, q = Math.sin(k * o) / s;
  const lift = 1 + Math.sin(k * Math.PI) * o * 0.16;
  return [0, 1, 2].map((i) => (a[i] * p + b[i] * q) * lift);
};

const rotator = (yaw, pitch) => {
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  return ([x, y, z]) => {
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
  };
};

/* Globe + arcs */
export function drawGlobe(ctx, cx, cy, R, t, yaw, pitch) {
  const rot = rotator(yaw, pitch);
  const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.35);
  halo.addColorStop(0, 'rgba(10,99,255,.55)'); halo.addColorStop(1, 'rgba(10,99,255,0)');
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, 7); ctx.fill();

  const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.45, R * 0.05, cx, cy, R);
  body.addColorStop(0, '#0b3a8f'); body.addColorStop(0.55, '#04153a'); body.addColorStop(0.9, '#031236'); body.addColorStop(1, '#0a5cff');
  ctx.fillStyle = body; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();

  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(60,140,255,.18)';
  const line = (pts) => {
    ctx.beginPath(); let pen = false;
    for (const p of pts) {
      const [x, y, z] = rot(p);
      if (z < 0) { pen = false; continue; }
      pen ? ctx.lineTo(cx + x * R, cy - y * R) : ctx.moveTo(cx + x * R, cy - y * R); pen = true;
    }
    ctx.stroke();
  };
  for (let lon = 0; lon < 360; lon += 20) line(Array.from({ length: 37 }, (_, i) => vec(lon, -90 + i * 5)));
  for (let lat = -60; lat <= 60; lat += 20) line(Array.from({ length: 73 }, (_, i) => vec(i * 5, lat)));

  const size = Math.max(1, R * 0.0135);
  for (const d of DOTS) {
    const [x, y, z] = rot(d);
    if (z <= 0.02) continue;
    ctx.fillStyle = `rgba(${25 + (1 - z) * 10},${150 + (1 - z) * 70},255,${0.25 + z * 0.75})`;
    ctx.beginPath(); ctx.arc(cx + x * R, cy - y * R, size * (0.55 + z * 0.55), 0, 7); ctx.fill();
  }

  LINKS.forEach(([a, b], n) => {
    const pts = Array.from({ length: 33 }, (_, i) => slerp(CITIES[a], CITIES[b], i / 32));
    ctx.strokeStyle = 'rgba(25,211,255,.32)'; line(pts);
    const k = (t * 0.22 + n * 0.173) % 1;
    const [x, y, z] = rot(slerp(CITIES[a], CITIES[b], k));
    if (z > 0) {
      ctx.fillStyle = '#dff8ff'; ctx.shadowColor = '#19d3ff'; ctx.shadowBlur = 10;
      ctx.beginPath(); ctx.arc(cx + x * R, cy - y * R, size * 1.5, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }
  });
}

/* Tilted orbit ring; front=true wala hissa V ke upar draw hota hai */
export function drawOrbit(ctx, cx, cy, R, t, front) {
  const rx = R * 1.34, ry = R * 0.34, tilt = -14 * RAD;
  const from = front ? 0 : Math.PI, to = from + Math.PI;
  ctx.save(); ctx.translate(cx, cy + R * 0.1); ctx.rotate(tilt); ctx.lineCap = 'round';
  const arc = (a, b, w, style, k = 1) => { ctx.lineWidth = w; ctx.strokeStyle = style; ctx.beginPath(); ctx.ellipse(0, 0, rx * k, ry * k, 0, a, b); ctx.stroke(); };
  const g = ctx.createLinearGradient(-rx, 0, rx, 0);
  g.addColorStop(0, '#19d3ff'); g.addColorStop(0.45, '#0a5cff'); g.addColorStop(1, '#19d3ff');
  ctx.globalAlpha = front ? 1 : 0.5;
  arc(from, to, R * 0.085, 'rgba(10,92,255,.2)');
  arc(from, to, R * 0.038, g);
  arc(from, to, R * 0.008, '#c8f4ff', 1.012);
  arc(from, to, 1, 'rgba(25,211,255,.55)', 1.11);
  for (let i = 0; i < 3; i++) {
    const a = (t * 0.55 + (i * Math.PI * 2) / 3) % (Math.PI * 2);
    if ((Math.sin(a) >= 0) !== front) continue;
    const x = Math.cos(a) * rx, y = Math.sin(a) * ry;
    const s = ctx.createRadialGradient(x, y, 0, x, y, R * 0.14);
    s.addColorStop(0, '#fff'); s.addColorStop(0.25, 'rgba(25,211,255,.8)'); s.addColorStop(1, 'rgba(25,211,255,0)');
    ctx.fillStyle = s; ctx.beginPath(); ctx.arc(x, y, R * 0.14, 0, 7); ctx.fill();
  }
  ctx.restore();
}

/* Logo ke neeche wale platform rings */
export function drawPlatform(ctx, cx, cy, R, t) {
  ctx.save();
  for (let i = 0; i < 4; i++) {
    const k = (t * 0.18 + i / 4) % 1;
    ctx.globalAlpha = Math.sin(k * Math.PI);
    ctx.strokeStyle = i % 2 ? '#19d3ff' : '#0a5cff'; ctx.lineWidth = 1 + (1 - k) * 3;
    ctx.beginPath(); ctx.ellipse(cx, cy, R * (0.25 + k * 1.2), R * (0.035 + k * 0.17), 0, 0, 7); ctx.stroke();
  }
  ctx.restore();
}
