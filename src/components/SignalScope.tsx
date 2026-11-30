import { useEffect, useRef } from "react";

/*
  Fig. 1 — an oscilloscope in roll mode. A leaky integrate-and-fire neuron (CH1)
  and a raster of neurons with phase-shifted drive (CH2) start buried in probe
  noise and settle into a clean, labelled spike train.
  Cost: one 2D canvas, ~30 fps, paused off-screen and in background tabs,
  a single static frame under prefers-reduced-motion.
*/

type Palette = { ink: string; ink3: string; rule: string; rule2: string; accent: string; bg: string };

const SAMPLE_PX = 3; // css px per sample
const RATE = 42; // samples per second
const RESOLVE_MS = 3200;
const TAU = 20;
const PERIOD = 120;

function readPalette(el: Element): Palette {
  const cs = getComputedStyle(el);
  const v = (n: string) => cs.getPropertyValue(n).trim();
  return { ink: v("--ink"), ink3: v("--ink-3"), rule: v("--rule"), rule2: v("--rule-2"), accent: v("--accent"), bg: v("--paper-2") };
}

// Small deterministic PRNG so the noise looks the same on every visit.
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function SignalScope({ rows = 16 }: { rows?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const status = statusRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rand = mulberry32(20260722);
    const gauss = () => (rand() + rand() + rand() - 1.5) * 1.15;

    let pal = readPalette(canvas);
    let W = 0, H = 0, N = 0, R = rows;
    let k = 0; // global sample counter
    let vTrace = 0;
    let vRows = new Float32Array(R);
    let trace = new Float32Array(0); // displayed V
    let traceSpike = new Uint8Array(0);
    let raster = new Uint8Array(0); // N * R, 0 none, 1 noise, 2 signal
    let head = 0;
    let clarity = reduce ? 1 : 0;
    let resolveStart = -1;
    let visible = false;
    let raf = 0;
    let last = 0;
    let acc = 0;
    const fpsInterval = 1000 / (window.innerWidth < 640 ? 24 : 30);

    const drive = (kk: number, phase: number) => 0.05 + 0.046 * Math.sin((2 * Math.PI * kk) / PERIOD - phase);

    function pushSample(c: number) {
      const noise = 1 - c;
      // CH1
      vTrace += -vTrace / TAU + drive(k, 0) + noise * gauss() * 0.05;
      let spike = 0;
      if (vTrace >= 1) { spike = 1; vTrace = 0; }
      if (vTrace < -0.3) vTrace = -0.3;
      trace[head] = vTrace + noise * gauss() * 0.32;
      traceSpike[head] = spike || (rand() < noise * 0.05 ? 1 : 0);
      // CH2
      for (let r = 0; r < R; r++) {
        vRows[r] += -vRows[r] / TAU + drive(k, (r + 1) * 0.38);
        let cell = 0;
        if (vRows[r] >= 1) { vRows[r] = 0; cell = rand() < noise * 0.55 ? 0 : 2; }
        if (!cell && rand() < noise * 0.11) cell = 1;
        raster[head * R + r] = cell;
      }
      head = (head + 1) % N;
      k++;
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      if (!rect.width) return;
      const dprCap = rect.width < 560 ? 1.5 : 2;
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      W = rect.width; H = rect.height;
      canvas!.width = Math.round(W * dpr);
      canvas!.height = Math.round(H * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      R = rect.width < 420 ? Math.min(rows, 10) : rows;
      N = Math.max(60, Math.floor(W / SAMPLE_PX));
      trace = new Float32Array(N);
      traceSpike = new Uint8Array(N);
      raster = new Uint8Array(N * R);
      vRows = new Float32Array(R);
      head = 0; vTrace = 0; k = 0;
      // Prefill. Static frame shows the whole story: noise on the left, signal on the right.
      for (let i = 0; i < N; i++) {
        const c = reduce ? Math.min(1, Math.max(0, (i / N - 0.12) / 0.45)) : clarity;
        pushSample(c);
      }
      draw();
    }

    function draw() {
      const c = ctx!;
      c.clearRect(0, 0, W, H);
      const pad = 12;
      const splitY = Math.round(H * 0.56);
      const top = { y0: 30, y1: splitY - 10 };
      const bot = { y0: splitY + 22, y1: H - pad };

      // graticule
      c.strokeStyle = pal.rule;
      c.lineWidth = 1;
      c.beginPath();
      const cols = 10;
      for (let i = 1; i < cols; i++) {
        const x = Math.round((W / cols) * i) + 0.5;
        c.moveTo(x, 0); c.lineTo(x, H);
      }
      for (let i = 1; i < 8; i++) {
        const y = Math.round((H / 8) * i) + 0.5;
        c.moveTo(0, y); c.lineTo(W, y);
      }
      c.stroke();
      c.strokeStyle = pal.rule2;
      c.beginPath();
      c.moveTo(0, splitY + 0.5); c.lineTo(W, splitY + 0.5);
      c.stroke();

      const vToY = (v: number) => top.y1 - (Math.max(-0.4, Math.min(1.35, v)) / 1.35) * (top.y1 - top.y0);

      // threshold
      const thY = Math.round(vToY(1)) + 0.5;
      c.setLineDash([4, 4]);
      c.strokeStyle = pal.ink3;
      c.beginPath(); c.moveTo(0, thY); c.lineTo(W, thY); c.stroke();
      c.setLineDash([]);

      // CH1 trace
      const dx = W / N;
      c.strokeStyle = pal.accent;
      c.lineWidth = 1.6;
      c.lineJoin = "round";
      c.beginPath();
      for (let i = 0; i < N; i++) {
        const idx = (head + i) % N;
        const x = i * dx;
        if (traceSpike[idx]) {
          c.lineTo(x, vToY(1));
          c.lineTo(x, top.y0 - 8);
          c.lineTo(x, vToY(0));
        } else {
          const y = vToY(trace[idx]);
          if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
        }
      }
      c.stroke();

      // CH2 raster
      const rowH = (bot.y1 - bot.y0) / R;
      const tickH = Math.max(3, rowH * 0.62);
      for (let i = 0; i < N; i++) {
        const idx = (head + i) % N;
        const x = Math.round(i * dx);
        for (let r = 0; r < R; r++) {
          const cell = raster[idx * R + r];
          if (!cell) continue;
          c.fillStyle = cell === 2 ? pal.ink : pal.ink3;
          c.globalAlpha = cell === 2 ? 1 : 0.55;
          c.fillRect(x, bot.y0 + r * rowH + (rowH - tickH) / 2, cell === 2 ? 1.6 : 1.2, tickH);
        }
      }
      c.globalAlpha = 1;

      // labels
      c.font = "500 10px 'Geist Mono Variable', ui-monospace, monospace";
      c.textBaseline = "middle";
      const label = (text: string, x: number, y: number, color: string) => {
        const w = c.measureText(text).width + 10;
        c.fillStyle = pal.bg;
        c.fillRect(x - 5, y - 8, w, 16);
        c.fillStyle = color;
        c.fillText(text, x, y);
      };
      label("CH1  V_mem", pad, 15, pal.ink3);
      label("V_th", pad, thY, pal.ink3);
      label("CH2  RASTER × " + R, pad, splitY + 11, pal.ink3);
      const sigma = (1 - clarity) * 0.32;
      const readout = clarity >= 0.999 ? "σ_noise 0.00  LOCKED" : `σ_noise ${sigma.toFixed(2)}`;
      c.textAlign = "right";
      label(readout, W - pad, 15, clarity >= 0.999 ? pal.accent : pal.ink3);
      c.textAlign = "left";
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (!last) last = now;
      const elapsed = now - last;
      if (elapsed < fpsInterval) return;
      last = now - (elapsed % fpsInterval);
      if (resolveStart < 0) resolveStart = now;
      const t = Math.min(1, (now - resolveStart) / RESOLVE_MS);
      clarity = t < 1 ? t * t * (3 - 2 * t) : 1;
      acc += (Math.min(elapsed, 100) / 1000) * RATE;
      while (acc >= 1) { pushSample(clarity); acc -= 1; }
      draw();
      const s = clarity >= 0.999 ? "Locked" : "Acquiring";
      if (status && status.textContent !== s) status.textContent = s;
    }

    function start() {
      if (reduce || raf || !visible || document.hidden) return;
      last = 0;
      raf = requestAnimationFrame(frame);
    }
    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) start(); else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    const onTheme = () => requestAnimationFrame(() => { pal = readPalette(canvas); draw(); });
    window.addEventListener("themechange", onTheme);
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", onTheme);
    if (reduce && status) status.textContent = "Static frame";
    // Redraw once fonts are ready so canvas labels use Geist Mono.
    document.fonts?.ready.then(() => draw()).catch(() => {});

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("themechange", onTheme);
      mq.removeEventListener("change", onTheme);
    };
  }, [rows]);

  return (
    <figure className="scope">
      <div className="scope-bar" aria-hidden="true">
        <span className="ch">
          <span className="c1"><i />CH1 Membrane</span>
          <span className="c2"><i />CH2 Spikes</span>
        </span>
        <span className="scope-live" ref={statusRef}>Acquiring</span>
      </div>
      <div className="scope-canvas-wrap">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Animated oscilloscope illustration. A neuron's membrane voltage starts buried in noise and settles into a clean, regular spike train crossing a dashed threshold line. Below it, a raster of spiking neurons resolves from random dots into ordered diagonal wavefronts."
        />
      </div>
      <figcaption>
        <span><b>Fig. 1</b> Leaky integrate-and-fire neuron, computed in your browser.</span>
        <span className="tag-illustration">Illustration · not a result</span>
      </figcaption>
    </figure>
  );
}
