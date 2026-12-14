# Seamless brand loop render karta hai (Playwright + ffmpeg):  python3 scripts/render-video.py
import base64, pathlib, re, subprocess, tempfile
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parent.parent
a = root / 'public/assets'
js = re.sub(r'^export ', '', (root / 'src/globe.js').read_text(), flags=re.M)
uri = lambda f: 'data:image/webp;base64,' + base64.b64encode((a / f).read_bytes()).decode()
W, H, N, FPS = 1280, 800, 300, 25
page_js = js + '''
const cv = document.querySelector('canvas'), ctx = cv.getContext('2d');
const load = (s) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = s; });
let V, WORD;
window.ready = Promise.all([load(%r), load(%r)]).then(([v, w]) => { V = v; WORD = w; });
window.frame = (k) => {
  const W = 1280, H = 800, cx = W / 2, cy = 340, R = 240, TAU = Math.PI * 2;
  const bg = ctx.createRadialGradient(cx, cy, 50, cx, cy, 760);
  bg.addColorStop(0, '#08265f'); bg.addColorStop(1, '#020817');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = `rgba(150,205,255,${0.15 + 0.5 * Math.abs(Math.sin(TAU * (k * 2 + i * 0.13)))})`;
    ctx.fillRect(((i * 0.618034) %% 1) * W, ((i * 0.754877) %% 1) * H, 2, 2);
  }
  const orbitT = k * (TAU / 0.55);
  drawPlatform(ctx, cx, 725, R * 1.3, k * (2 / 0.18));
  drawOrbit(ctx, cx, cy, R, orbitT, false);
  drawGlobe(ctx, cx, cy, R, k * (3 / 0.22), -1.1 + k * TAU, 0.28);
  const vw = R * 2.25, vh = vw * V.height / V.width, bob = Math.sin(k * TAU * 2) * 8;
  ctx.shadowColor = 'rgba(0,8,35,.8)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 16;
  ctx.drawImage(V, cx - vw / 2, cy - vh * 0.47 + bob, vw, vh);
  ctx.shadowColor = 'transparent';
  drawOrbit(ctx, cx, cy, R, orbitT, true);
  const ww = 600, wh = ww * WORD.height / WORD.width;
  ctx.shadowColor = 'rgba(10,92,255,.9)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 4;
  ctx.drawImage(WORD, cx - ww / 2, 610, ww, wh);
  ctx.shadowColor = 'transparent'; ctx.shadowOffsetY = 0;
  return cv.toDataURL('image/jpeg', 0.92);
};
''' % (uri('v-mark.webp'), uri('wordmark.webp'))

with tempfile.TemporaryDirectory() as tmp, sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.set_content(f'<canvas width="{W}" height="{H}"></canvas>')
    pg.add_script_tag(content=page_js); pg.evaluate('window.ready')
    for i in range(N):
        data = pg.evaluate(f'frame({i}/{N})').split(',')[1]
        pathlib.Path(tmp, f'{i:04d}.jpg').write_bytes(base64.b64decode(data))
    b.close()
    base = ['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/%04d.jpg']
    subprocess.run(base + ['-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(a / 'brand-loop.mp4')], check=True)
    subprocess.run(base + ['-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '40', '-row-mt', '1', '-pix_fmt', 'yuv420p', str(a / 'brand-loop.webm')], check=True)
    (a / 'poster.jpg').write_bytes(pathlib.Path(tmp, '0000.jpg').read_bytes())
