// The hero's canvas: dots fly in and join into the name as a connected mesh, then scatter
// into a slow field of dots and lines that reacts to the mouse.

type Dot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  bx: number;
  by: number;
  tx: number;
  ty: number;
  keep: boolean;
  alpha: number;
  right: number;
  down: number;
};

export function startField(
  canvas: HTMLCanvasElement,
  title: HTMLElement,
  onFormed: () => void,
  reduced: boolean,
): () => void {
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    onFormed();
    return () => {};
  }

  let w = 0;
  let h = 0;
  let raf = 0;
  let running = true;
  let disposed = false;
  let phase: "wait" | "form" | "free" = "wait";
  let formStart = 0;
  let dots: Dot[] = [];
  const mouse = { x: -9999, y: -9999 };
  const colors = { fg: "#e8e4e8", accent: "#7386ff" };

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colors.fg = cs.getPropertyValue("--foreground").trim() || colors.fg;
    colors.accent = cs.getPropertyValue("--primary-text").trim() || colors.accent;
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const ambientCount = () => Math.round(Math.min(120, Math.max(34, (w * h) / 14000)));

  const drift = (d: Dot) => {
    const a = Math.random() * Math.PI * 2;
    const speed = reduced ? 0 : 0.12 + Math.random() * 0.3;
    d.bx = Math.cos(a) * speed;
    d.by = Math.sin(a) * speed;
  };

  const makeDot = (x: number, y: number): Dot => ({
    x,
    y,
    vx: 0,
    vy: 0,
    bx: 0,
    by: 0,
    tx: x,
    ty: y,
    keep: true,
    alpha: 1,
    right: -1,
    down: -1,
  });

  const seedAmbient = () => {
    dots = Array.from({ length: ambientCount() }, () => {
      const d = makeDot(Math.random() * w, Math.random() * h);
      drift(d);
      d.vx = d.bx;
      d.vy = d.by;
      return d;
    });
    phase = "free";
  };

  // Draw the name off-screen where the real heading sits and keep the inked grid points.
  const sample = (): boolean => {
    const cr = canvas.getBoundingClientRect();
    const tr = title.getBoundingClientRect();
    const cs = getComputedStyle(title);
    const size = parseFloat(cs.fontSize);
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.ceil(w));
    off.height = Math.max(1, Math.ceil(h));
    const o = off.getContext("2d", { willReadFrequently: true });
    if (!o || !size) return false;
    o.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    o.direction = getComputedStyle(title).direction === "rtl" ? "rtl" : "ltr";
    o.textAlign = "center";
    o.textBaseline = "middle";
    o.fillStyle = "#000";
    o.fillText(title.textContent ?? "", tr.left - cr.left + tr.width / 2, tr.top - cr.top + tr.height / 2);
    const data = o.getImageData(0, 0, off.width, off.height).data;

    let step = Math.max(5, Math.round(size / 20));
    let cells: [number, number][] = [];
    for (let tries = 0; tries < 8; tries++) {
      cells = [];
      for (let gy = 0; gy * step < off.height; gy++) {
        for (let gx = 0; gx * step < off.width; gx++) {
          if ((data[(gy * step * off.width + gx * step) * 4 + 3] ?? 0) > 120) cells.push([gx, gy]);
        }
      }
      if (cells.length <= 1100) break;
      step += 1;
    }
    if (cells.length < 20) return false;

    const index = new Map<string, number>();
    cells.forEach(([gx, gy], i) => index.set(`${gx},${gy}`, i));
    dots = cells.map(([gx, gy]) => {
      const d = makeDot(Math.random() * w, Math.random() * h);
      d.tx = gx * step;
      d.ty = gy * step;
      d.keep = false;
      d.right = index.get(`${gx + 1},${gy}`) ?? -1;
      d.down = index.get(`${gx},${gy + 1}`) ?? -1;
      return d;
    });
    const keepEvery = Math.max(1, Math.floor(dots.length / ambientCount()));
    dots.forEach((d, i) => {
      d.keep = i % keepEvery === 0;
    });
    return true;
  };

  const release = () => {
    for (const d of dots) {
      drift(d);
      const a = Math.random() * Math.PI * 2;
      const burst = d.keep ? 2.2 : 0.8;
      d.vx = Math.cos(a) * burst;
      d.vy = Math.sin(a) * burst;
    }
    phase = "free";
    onFormed();
  };

  const drawDots = (radius: number) => {
    ctx.fillStyle = colors.fg;
    for (const d of dots) {
      ctx.globalAlpha = 0.9 * d.alpha;
      ctx.beginPath();
      ctx.arc(d.x, d.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const frame = (now: number) => {
    if (disposed) return;
    raf = requestAnimationFrame(frame);
    if (!running || phase === "wait") return;
    ctx.clearRect(0, 0, w, h);

    if (phase === "form") {
      for (const d of dots) {
        d.vx = (d.vx + (d.tx - d.x) * 0.03) * 0.85;
        d.vy = (d.vy + (d.ty - d.y) * 0.03) * 0.85;
        d.x += d.vx;
        d.y += d.vy;
      }
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 0.7;
      ctx.globalAlpha = 0.55;
      ctx.beginPath();
      for (const d of dots) {
        for (const n of [d.right, d.down]) {
          const q = n >= 0 ? dots[n] : undefined;
          if (q && Math.abs(q.x - d.x) + Math.abs(q.y - d.y) < 70) {
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(q.x, q.y);
          }
        }
      }
      ctx.stroke();
      drawDots(1.5);
      if (now - formStart > 1900) release();
    } else {
      dots = dots.filter((d) => d.keep || d.alpha > 0.02);
      for (const d of dots) {
        if (!d.keep) d.alpha *= 0.93;
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0.01) {
          const f = ((130 - dist) / 130) * 0.6;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
        }
        d.vx += (d.bx - d.vx) * 0.04;
        d.vy += (d.by - d.vy) * 0.04;
        d.x += d.vx;
        d.y += d.vy;
        if (d.keep) {
          if (d.x < -20) d.x = w + 20;
          else if (d.x > w + 20) d.x = -20;
          if (d.y < -20) d.y = h + 20;
          else if (d.y > h + 20) d.y = -20;
        }
      }
      ctx.lineWidth = 0.7;
      const kept = dots.filter((d) => d.keep);
      for (let i = 0; i < kept.length; i++) {
        const a = kept[i];
        if (!a) continue;
        for (let j = i + 1; j < kept.length; j++) {
          const b = kept[j];
          if (!b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.strokeStyle = colors.fg;
            ctx.globalAlpha = (1 - dist / 130) * 0.28;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 190) {
          ctx.strokeStyle = colors.accent;
          ctx.globalAlpha = (1 - md / 190) * 0.9;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }
      drawDots(1.7);
    }
    ctx.globalAlpha = 1;
  };

  const onResize = () => {
    resize();
    if (phase === "form") release();
  };
  const onMove = (e: PointerEvent) => {
    if (reduced) return;
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
  };
  const io = new IntersectionObserver((entries) => {
    running = entries.some((e) => e.isIntersecting);
  });
  const mo = new MutationObserver(readColors);

  readColors();
  resize();
  io.observe(canvas);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", onResize);
  window.addEventListener("pointermove", onMove, { passive: true });
  raf = requestAnimationFrame(frame);

  if (reduced) {
    seedAmbient();
    onFormed();
  } else {
    const fallback = () => {
      seedAmbient();
      onFormed();
    };
    document.fonts
      .load(`800 64px Nix`, title.textContent ?? "")
      .then(() => {
        if (disposed) return;
        if (sample()) {
          phase = "form";
          formStart = performance.now();
        } else fallback();
      })
      .catch(() => {
        if (!disposed) fallback();
      });
  }

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    mo.disconnect();
    window.removeEventListener("resize", onResize);
    window.removeEventListener("pointermove", onMove);
  };
}
