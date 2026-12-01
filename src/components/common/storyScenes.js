/**
 * Animated hero scenes for the service story pages (owner 2026-11-19:
 * unlocked.microsoft.com style, but every story must look different).
 * Each service has its own full scene composition, its own text placement
 * and its own colours; nothing is shared except the drawing helpers.
 *
 *   siem       left text  · log streams flow in from every edge to one core
 *   ueba       right text · a large crowd, one person pulsing as unusual
 *   aiguard    centre     · shield ripples spreading over a sea of waves
 *   threat     left text  · a turning dotted globe with attack arcs that land
 *   soar       right text · playbook lanes running down the left like a circuit
 *   graph      left text  · a case graph filling the right half
 *   assets     centre     · a data-centre aisle in perspective, blinking racks
 *   compliance right text · a big turning seal with report pages floating up
 */

// dark -> mid -> light per story. Following unlocked.microsoft.com, the mid
// tone is a muted colour in a clearly different hue from the dark one
// (owner 2026-11-19: UEBA's first two looked the same).
export const THEMES = {
  siem: { top: '#04121f', bottom: '#0a2b45', glow: '#1f8fd6', strand: '#5cc8f5', dot: '#c9ecff', accent: '#7fe3ff', mid: '#1a6b6b', light: '#dcebf5' },
  ueba: { top: '#070d24', bottom: '#14204d', glow: '#3d6fe0', strand: '#8fb3ff', dot: '#dbe5ff', accent: '#ffb547', mid: '#8c4f6b', light: '#f0e6ee' },
  aiguard: { top: '#05122a', bottom: '#0b2f5c', glow: '#2f7df0', strand: '#6fc3ff', dot: '#d3ecff', accent: '#9ad8ff', mid: '#463668', light: '#dfeefa' },
  threat: { top: '#1a0907', bottom: '#3a1410', glow: '#e2553f', strand: '#f79a6e', dot: '#ffe0cf', accent: '#ff7a59', mid: '#2f4a5c', light: '#d4c3b4' },
  soar: { top: '#06170d', bottom: '#0f3320', glow: '#3fae4f', strand: '#9fe08a', dot: '#e6fadb', accent: '#c8f56a', mid: '#6b5a2a', light: '#e0efd9' },
  graph: { top: '#16081d', bottom: '#33123f', glow: '#b84fe0', strand: '#ef8fd8', dot: '#fde6f7', accent: '#ffb3ec', mid: '#2c5d7a', light: '#f1e2f2' },
  cases: { top: '#06181c', bottom: '#0d3036', glow: '#2bb3a6', strand: '#7fe0d4', dot: '#e0fbf7', accent: '#ffc861', mid: '#7a4b2a', light: '#e3f1ee' },
  assets: { top: '#060f26', bottom: '#11265a', glow: '#3d7cf5', strand: '#8fb6fa', dot: '#e2ecff', accent: '#5ef0a4', mid: '#2f6e5e', light: '#e0e8f7' },
  compliance: { top: '#0e0a24', bottom: '#261b55', glow: '#7a5cf0', strand: '#b9a2ff', dot: '#ece4ff', accent: '#ffd36b', mid: '#8a6a2a', light: '#ebe4f7' },
};

// Where the hero text sits for each story (CSS reads it as a class).
const ALIGN = { siem: 'left', ueba: 'right', aiguard: 'center', threat: 'left', soar: 'right', graph: 'left', cases: 'left', assets: 'center', compliance: 'right' };
export const sceneAlign = (id) => ALIGN[id] || 'center';

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`;
};
const rnd = (a, b) => a + Math.random() * (b - a);
const TAU = Math.PI * 2;
const narrow = (w) => w < 900;

function glowDot(ctx, x, y, r, color, a) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, rgba(color, a));
  g.addColorStop(0.35, rgba(color, a * 0.45));
  g.addColorStop(1, rgba(color, 0));
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function dot(ctx, x, y, r, color, a) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fillStyle = rgba(color, a);
  ctx.fill();
}

/* ---------------------------------------------------------- optional layers */

const makeBokeh = (n) =>
  Array.from({ length: n }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(8, 46), a: rnd(0.05, 0.18), ph: rnd(0, TAU), sp: rnd(0.15, 0.4) }));
const makeDust = (n) =>
  Array.from({ length: n }, () => ({ x: rnd(0, 1), y: rnd(0, 1), r: rnd(0.4, 1.8), v: rnd(0.00008, 0.0004), a: rnd(0.2, 0.8), ph: rnd(0, TAU) }));

function drawBokeh(ctx, w, h, t, th, B) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const b of B) {
    glowDot(ctx, b.x * w + Math.sin(t * b.sp + b.ph) * 18, b.y * h + Math.cos(t * b.sp * 0.8 + b.ph) * 12, b.r, th.dot, b.a * (0.7 + 0.3 * Math.sin(t + b.ph)));
  }
  ctx.restore();
}

function drawDust(ctx, w, h, t, th, D, moving) {
  for (const q of D) {
    if (moving) {
      q.y -= q.v;
      if (q.y < -0.02) q.y = 1.02;
    }
    dot(ctx, q.x * w + Math.sin(t * 0.4 + q.ph) * 8, q.y * h, q.r, th.dot, q.a * (0.5 + 0.5 * Math.sin(t * 1.6 + q.ph)));
  }
}

// Darken behind the text so it always reads well.
function drawVignette(ctx, w, h, th, align) {
  const x = narrow(w) || align === 'center' ? w / 2 : align === 'left' ? w * 0.3 : w * 0.7;
  const g = ctx.createRadialGradient(x, h * 0.55, 0, x, h * 0.55, Math.max(w * 0.36, 360));
  g.addColorStop(0, rgba(th.top, 0.7));
  g.addColorStop(1, rgba(th.top, 0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}

function base(ctx, w, h, th, gx, gy) {
  const g = ctx.createLinearGradient(0, 0, w * 0.4, h);
  g.addColorStop(0, th.top);
  g.addColorStop(1, th.bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  glowDot(ctx, gx, gy, Math.max(w, h) * 0.55, th.glow, 0.3);
}

// Motif centre: beside the text on wide screens, under it on phones.
const side = (w, h, align) => {
  if (narrow(w)) return [w / 2, h * 0.82];
  if (align === 'left') return [w * 0.76, h * 0.52];
  if (align === 'right') return [w * 0.24, h * 0.52];
  return [w / 2, h * 0.52];
};

/* ------------------------------------------------------------------- scenes */

const SCENES = {
  // Log streams pour in from the left, top and bottom edges into one core.
  siem: {
    init: () => ({
      lanes: Array.from({ length: 26 }, () => {
        const e = Math.random();
        return { edge: e < 0.6 ? 'left' : e < 0.8 ? 'top' : 'bottom', pos: rnd(0, 1), bend: rnd(-0.3, 0.3) };
      }),
      sparks: Array.from({ length: 420 }, () => ({ lane: Math.floor(rnd(0, 26)), p: rnd(0, 1), v: rnd(0.0015, 0.005), r: rnd(0.7, 2.2) })),
    }),
    draw(ctx, w, h, t, th, M, moving) {
      const [cx, cy] = side(w, h, 'left');
      base(ctx, w, h, th, cx, cy);
      const start = (L) => (L.edge === 'left' ? [-30, L.pos * h] : L.edge === 'top' ? [L.pos * w, -30] : [L.pos * w, h + 30]);
      const pt = (L, p) => {
        const [sx, sy] = start(L);
        const qx = (sx + cx) / 2 + L.bend * w * 0.2;
        const qy = (sy + cy) / 2 + L.bend * h * 0.4;
        const u = 1 - p;
        return [u * u * sx + 2 * u * p * qx + p * p * cx, u * u * sy + 2 * u * p * qy + p * p * cy];
      };
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 1;
      for (const L of M.lanes) {
        ctx.beginPath();
        for (let i = 0; i <= 40; i += 1) {
          const [x, y] = pt(L, i / 40);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(th.strand, 0.06);
        ctx.stroke();
      }
      for (const s of M.sparks) {
        if (moving) {
          s.p += s.v;
          if (s.p > 1) s.p = 0;
        }
        const [x, y] = pt(M.lanes[s.lane], s.p);
        dot(ctx, x, y, s.r, th.accent, 0.2 + s.p * 0.7);
      }
      const pulse = 0.8 + 0.2 * Math.sin(t * 2.2);
      glowDot(ctx, cx, cy, 190 * pulse, th.glow, 0.6);
      glowDot(ctx, cx, cy, 60, th.dot, 0.95);
      for (let k = 0; k < 3; k += 1) {
        const ph = (t * 0.35 + k / 3) % 1;
        ctx.beginPath();
        ctx.arc(cx, cy, 30 + ph * 160, 0, TAU);
        ctx.strokeStyle = rgba(th.accent, 0.35 * (1 - ph));
        ctx.stroke();
      }
      ctx.restore();
    },
  },

  // A wide crowd of small people; one of them pulses in amber.
  ueba: {
    init: () => {
      const people = [];
      for (let r = 0; r < 9; r += 1) {
        for (let c = 0; c < 13; c += 1) people.push({ gx: c / 12, gy: r / 8, jx: rnd(-0.03, 0.03), jy: rnd(-0.04, 0.04), ph: rnd(0, TAU), s: rnd(0.8, 1.15) });
      }
      return { people, odd: 5 * 13 + 4 };
    },
    draw(ctx, w, h, t, th, M) {
      const [cx, cy] = side(w, h, 'right');
      base(ctx, w, h, th, cx, cy);
      const W = narrow(w) ? w * 0.9 : w * 0.46;
      const H = narrow(w) ? h * 0.3 : h * 0.78;
      const P = M.people.map((q) => [
        cx - W / 2 + (q.gx + q.jx) * W + Math.sin(t * 0.5 + q.ph) * 3,
        cy - H / 2 + (q.gy + q.jy) * H + Math.cos(t * 0.4 + q.ph) * 3,
        q,
      ]);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const [ox, oy] = P[M.odd];
      // faint links between neighbours, brighter near the odd one
      ctx.lineWidth = 1;
      for (let i = 0; i < P.length; i += 1) {
        for (const j of [i + 1, i + 13]) {
          if (!P[j] || (j === i + 1 && j % 13 === 0)) continue;
          const near = Math.hypot(P[i][0] - ox, P[i][1] - oy) < 140;
          ctx.beginPath();
          ctx.moveTo(P[i][0], P[i][1]);
          ctx.lineTo(P[j][0], P[j][1]);
          ctx.strokeStyle = rgba(near ? th.accent : th.strand, near ? 0.22 : 0.08);
          ctx.stroke();
        }
      }
      P.forEach(([x, y, q], i) => {
        if (i === M.odd) return;
        const s = q.s * (narrow(w) ? 0.7 : 1);
        dot(ctx, x, y - 6 * s, 3.4 * s, th.dot, 0.75);
        ctx.beginPath();
        ctx.arc(x, y + 5 * s, 6 * s, Math.PI, TAU);
        ctx.fillStyle = rgba(th.strand, 0.55);
        ctx.fill();
      });
      for (let k = 0; k < 3; k += 1) {
        const ph = (t * 0.5 + k / 3) % 1;
        ctx.beginPath();
        ctx.arc(ox, oy, 10 + ph * 130, 0, TAU);
        ctx.strokeStyle = rgba(th.accent, 0.6 * (1 - ph));
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      glowDot(ctx, ox, oy, 60, th.accent, 0.6);
      dot(ctx, ox, oy - 7, 4.6, th.accent, 1);
      ctx.beginPath();
      ctx.arc(ox, oy + 7, 8.5, Math.PI, TAU);
      ctx.fillStyle = rgba(th.accent, 0.95);
      ctx.fill();
      ctx.restore();
    },
  },

  // Shield ripples from the centre, over a sea of waves along the bottom.
  aiguard: {
    init: () => ({}),
    draw(ctx, w, h, t, th) {
      const cx = w / 2;
      const cy = h * 0.5;
      base(ctx, w, h, th, cx, cy);
      const shield = (s) => {
        ctx.beginPath();
        ctx.moveTo(cx, cy - s);
        ctx.bezierCurveTo(cx + s * 0.5, cy - s * 0.85, cx + s * 0.8, cy - s * 0.82, cx + s * 0.8, cy - s * 0.72);
        ctx.lineTo(cx + s * 0.8, cy - s * 0.1);
        ctx.bezierCurveTo(cx + s * 0.8, cy + s * 0.5, cx + s * 0.42, cy + s * 0.85, cx, cy + s);
        ctx.bezierCurveTo(cx - s * 0.42, cy + s * 0.85, cx - s * 0.8, cy + s * 0.5, cx - s * 0.8, cy - s * 0.1);
        ctx.lineTo(cx - s * 0.8, cy - s * 0.72);
        ctx.bezierCurveTo(cx - s * 0.8, cy - s * 0.82, cx - s * 0.5, cy - s * 0.85, cx, cy - s);
        ctx.closePath();
      };
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const R = Math.min(w, h) * 0.3;
      for (let i = 0; i < 8; i += 1) {
        const ph = (t * 0.12 + i / 8) % 1;
        shield(R * (0.6 + ph * 2.2));
        ctx.strokeStyle = rgba(i % 2 ? th.strand : th.accent, 0.32 * (1 - ph));
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      // the sea: layered waves across the full width
      for (let k = 0; k < 16; k += 1) {
        ctx.beginPath();
        const y0 = h * 0.74 + k * h * 0.018;
        for (let x = -10; x <= w + 10; x += 8) {
          const y = y0 + Math.sin(x / (90 + k * 6) + t * (0.8 + k * 0.03) + k) * (10 + k);
          if (x === -10) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(k % 3 ? th.strand : th.dot, 0.12 + k * 0.012);
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
      ctx.restore();
    },
  },

  // A dotted globe turning slowly; attack arcs fly in and flash where they land.
  threat: {
    init: () => ({
      arcs: Array.from({ length: 20 }, () => ({ a: [rnd(-0.9, 0.9), rnd(0, TAU)], b: [rnd(-0.6, 0.6), rnd(0, TAU)], p: rnd(0, 1), v: rnd(0.004, 0.008) })),
    }),
    draw(ctx, w, h, t, th, M, moving) {
      const [cx, cy0] = side(w, h, 'left');
      const R = narrow(w) ? w * 0.42 : Math.min(w * 0.26, h * 0.46);
      const cy = narrow(w) ? h * 0.95 : cy0 + h * 0.06;
      base(ctx, w, h, th, cx, cy);
      const rot = t * 0.12;
      const proj = (lat, lon) => {
        const l = lon + rot;
        return [cx + R * Math.cos(lat) * Math.sin(l), cy - R * Math.sin(lat), Math.cos(lat) * Math.cos(l)];
      };
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      glowDot(ctx, cx, cy, R * 1.25, th.glow, 0.28);
      for (let la = -80; la <= 80; la += 8) {
        const lat = (la * Math.PI) / 180;
        const step = 6 / Math.max(0.25, Math.cos(lat));
        for (let lo = 0; lo < 360; lo += step) {
          const [x, y, z] = proj(lat, (lo * Math.PI) / 180);
          if (z > 0) dot(ctx, x, y, 1.3, th.strand, 0.15 + z * 0.55);
        }
      }
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, TAU);
      ctx.strokeStyle = rgba(th.strand, 0.25);
      ctx.lineWidth = 1;
      ctx.stroke();
      for (const A of M.arcs) {
        if (moving) {
          A.p += A.v;
          if (A.p > 1.35) A.p = 0;
        }
        const [x1, y1, z1] = proj(A.a[0], A.a[1]);
        const [x2, y2, z2] = proj(A.b[0], A.b[1]);
        if (z1 < 0 || z2 < 0) continue;
        const mx = (x1 + x2) / 2 + (((x1 + x2) / 2 - cx) * 0.5);
        const my = (y1 + y2) / 2 + (((y1 + y2) / 2 - cy) * 0.5) - 40;
        const p = Math.min(1, A.p);
        ctx.beginPath();
        for (let i = 0; i <= 30; i += 1) {
          const s = (i / 30) * p;
          const u = 1 - s;
          const x = u * u * x1 + 2 * u * s * mx + s * s * x2;
          const y = u * u * y1 + 2 * u * s * my + s * s * y2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = rgba(th.accent, 0.7);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        if (A.p >= 1) {
          const f = (A.p - 1) / 0.35;
          glowDot(ctx, x2, y2, 14 + f * 50, th.accent, 0.9 * (1 - f));
          ctx.beginPath();
          ctx.arc(x2, y2, 6 + f * 34, 0, TAU);
          ctx.strokeStyle = rgba(th.dot, 0.8 * (1 - f));
          ctx.stroke();
        }
      }
      ctx.restore();
    },
  },

  // Playbook lanes run down the left half like circuit traces, pulses
  // lighting each step as they pass.
  soar: {
    init: () => ({ pulses: Array.from({ length: 14 }, (_, i) => ({ lane: i % 5, p: rnd(0, 1), v: rnd(0.0018, 0.0035) })) }),
    draw(ctx, w, h, t, th, M, moving) {
      const nw = narrow(w);
      base(ctx, w, h, th, nw ? w / 2 : w * 0.25, h * 0.5);
      const lanes = 5;
      const x0 = nw ? w * 0.1 : w * 0.06;
      const gap = nw ? w * 0.2 : w * 0.085;
      // right-angle steps along each lane, like circuit traces
      const laneX = (l, y) => x0 + l * gap + ((Math.floor((y / h) * 6 + l) % 2) ? 14 : -14);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let l = 0; l < lanes; l += 1) {
        ctx.beginPath();
        let prev = null;
        for (let y = -10; y <= h + 10; y += 4) {
          const x = laneX(l, y);
          if (prev === null) ctx.moveTo(x, y);
          else if (x !== prev) ctx.lineTo(prev, y);
          ctx.lineTo(x, y);
          prev = x;
        }
        ctx.strokeStyle = rgba(th.strand, 0.3);
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      const lit = {};
      for (const p of M.pulses) {
        if (moving) {
          p.p += p.v;
          if (p.p > 1) p.p = 0;
        }
        const y = h * p.p;
        const x = laneX(p.lane, y);
        glowDot(ctx, x, y, 30, th.accent, 0.75);
        dot(ctx, x, y, 3.5, th.dot, 1);
        lit[`${p.lane}-${Math.round(p.p * 8)}`] = true;
      }
      for (let l = 0; l < lanes; l += 1) {
        for (let s = 1; s < 8; s += 1) {
          const y = (h * s) / 8;
          const x = laneX(l, y);
          const on = lit[`${l}-${s}`];
          ctx.fillStyle = rgba(on ? th.accent : th.glow, on ? 0.9 : 0.5);
          ctx.fillRect(x - 8, y - 8, 16, 16);
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(t * (l % 2 ? 0.7 : -0.7));
          ctx.setLineDash([3, 4]);
          ctx.beginPath();
          ctx.arc(0, 0, 16, 0, TAU);
          ctx.strokeStyle = rgba(th.dot, on ? 0.85 : 0.3);
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.restore();
        }
      }
      ctx.restore();
    },
  },

  // A case graph spread over the right half, pulses travelling its links.
  graph: {
    init: () => {
      const nodes = Array.from({ length: 46 }, (_, i) => ({ x: rnd(0, 1), y: rnd(0, 1), r: i < 6 ? rnd(7, 10) : rnd(2.5, 5), ph: rnd(0, TAU) }));
      const edges = [];
      nodes.forEach((n, i) => {
        nodes
          .map((m, j) => [j, Math.hypot(m.x - n.x, m.y - n.y)])
          .filter(([j]) => j !== i)
          .sort((a, b) => a[1] - b[1])
          .slice(0, 3)
          .forEach(([j]) => i < j && edges.push([i, j]));
      });
      return { nodes, edges, pulses: Array.from({ length: 16 }, () => ({ e: Math.floor(rnd(0, edges.length)), p: rnd(0, 1), v: rnd(0.006, 0.012) })) };
    },
    draw(ctx, w, h, t, th, M, moving) {
      const x0 = narrow(w) ? 0 : w * 0.5;
      const x1 = w;
      const y0 = narrow(w) ? h * 0.65 : h * 0.06;
      const y1 = h * 0.96;
      base(ctx, w, h, th, (x0 + x1) / 2, (y0 + y1) / 2);
      const P = M.nodes.map((n) => [x0 + n.x * (x1 - x0) + Math.sin(t * 0.5 + n.ph) * 6, y0 + n.y * (y1 - y0) + Math.cos(t * 0.4 + n.ph) * 6]);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineWidth = 1.2;
      for (const [i, j] of M.edges) {
        ctx.beginPath();
        ctx.moveTo(P[i][0], P[i][1]);
        ctx.lineTo(P[j][0], P[j][1]);
        ctx.strokeStyle = rgba(th.strand, 0.28);
        ctx.stroke();
      }
      for (const p of M.pulses) {
        if (moving) {
          p.p += p.v;
          if (p.p > 1) {
            p.p = 0;
            p.e = Math.floor(rnd(0, M.edges.length));
          }
        }
        const [i, j] = M.edges[p.e];
        glowDot(ctx, P[i][0] + (P[j][0] - P[i][0]) * p.p, P[i][1] + (P[j][1] - P[i][1]) * p.p, 18, th.accent, 0.85);
      }
      M.nodes.forEach((n, i) => {
        glowDot(ctx, P[i][0], P[i][1], n.r * 4, th.glow, 0.45);
        dot(ctx, P[i][0], P[i][1], n.r, th.dot, 0.9);
      });
      ctx.restore();
    },
  },

  // Looking down a data-centre aisle: racks on both sides, lights blinking.
  assets: {
    init: () => ({ leds: Array.from({ length: 2 * 9 * 14 }, () => ({ ph: rnd(0, TAU), sp: rnd(0.8, 3), green: Math.random() < 0.7 })) }),
    draw(ctx, w, h, t, th, M) {
      const vx = w / 2;
      const vy = h * 0.5;
      base(ctx, w, h, th, vx, vy);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      // floor and ceiling lines converging on the far end of the aisle
      ctx.lineWidth = 1;
      for (let i = -10; i <= 10; i += 1) {
        ctx.beginPath();
        ctx.moveTo(vx, vy);
        ctx.lineTo(vx + i * w * 0.12, h + 10);
        ctx.strokeStyle = rgba(th.strand, 0.08);
        ctx.stroke();
      }
      for (let k = 0; k < 9; k += 1) {
        const d = 0.12 + (k / 8) ** 1.5 * 0.95; // near racks are larger
        const halfW = w * 0.62 * d;
        const top = vy - h * 0.55 * d;
        const bot = vy + h * 0.5 * d;
        const rw = w * 0.05 * d;
        for (const sgn of [-1, 1]) {
          const x = vx + sgn * halfW - (sgn > 0 ? rw : 0);
          ctx.fillStyle = rgba(th.glow, 0.05 + d * 0.06);
          ctx.fillRect(x, top, rw, bot - top);
          ctx.strokeStyle = rgba(th.strand, 0.12 + d * 0.25);
          ctx.strokeRect(x, top, rw, bot - top);
          for (let s = 0; s < 14; s += 1) {
            const L = M.leds[(sgn > 0 ? 126 : 0) + k * 14 + s];
            const ly = top + ((s + 0.5) * (bot - top)) / 14;
            const a = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * L.sp + L.ph));
            dot(ctx, x + rw * (sgn > 0 ? 0.25 : 0.75), ly, 0.8 + d * 2.2, L.green ? th.accent : th.dot, a * (0.4 + d * 0.6));
          }
        }
      }
      // ceiling light strip running down the aisle
      for (let k = 0; k < 12; k += 1) {
        const d = (k / 11) ** 1.6;
        glowDot(ctx, vx, vy - h * 0.55 * (0.1 + d * 0.9), 10 + d * 40, th.dot, 0.25);
      }
      ctx.restore();
    },
  },

  // A large seal turning on the left, report pages drifting upwards.
  compliance: {
    init: () => ({ pages: Array.from({ length: 12 }, () => ({ x: rnd(-0.5, 0.5), y: rnd(0, 1), v: rnd(0.0004, 0.001), rot: rnd(-0.4, 0.4), s: rnd(0.6, 1.1) })) }),
    draw(ctx, w, h, t, th, M, moving) {
      const [cx, cy] = side(w, h, 'right');
      const R = narrow(w) ? w * 0.25 : Math.min(w * 0.17, h * 0.3);
      base(ctx, w, h, th, cx, cy);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      // floating pages
      for (const pg of M.pages) {
        if (moving) {
          pg.y -= pg.v;
          if (pg.y < -0.15) pg.y = 1.1;
        }
        const x = cx + pg.x * R * 4;
        const y = pg.y * h;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(pg.rot + Math.sin(t * 0.5 + pg.x * 9) * 0.1);
        const pw = 44 * pg.s;
        const ph = 58 * pg.s;
        ctx.fillStyle = rgba(th.strand, 0.1);
        ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
        ctx.strokeStyle = rgba(th.dot, 0.35);
        ctx.strokeRect(-pw / 2, -ph / 2, pw, ph);
        for (let l = 0; l < 4; l += 1) {
          ctx.fillStyle = rgba(th.dot, 0.3);
          ctx.fillRect(-pw / 2 + 6, -ph / 2 + 10 + l * 10 * pg.s, pw - 12 - (l === 3 ? 12 : 0), 2);
        }
        ctx.restore();
      }
      glowDot(ctx, cx, cy, R * 1.6, th.glow, 0.5);
      for (let i = 0; i < 28; i += 1) {
        const a = (i / 28) * TAU + t * 0.1;
        dot(ctx, cx + Math.cos(a) * R * 0.82, cy + Math.sin(a) * R * 0.82, R * 0.16, th.strand, 0.26);
      }
      for (let i = 0; i < 48; i += 1) {
        const a = (i / 48) * TAU - t * 0.22;
        dot(ctx, cx + Math.cos(a) * R * 1.2, cy + Math.sin(a) * R * 1.2, 1.6, th.dot, 0.5 + 0.5 * Math.sin(t * 2 + i));
      }
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.64, 0, TAU);
      ctx.fillStyle = rgba(th.glow, 0.35);
      ctx.fill();
      ctx.strokeStyle = rgba(th.dot, 0.6);
      ctx.lineWidth = 2;
      ctx.stroke();
      // check mark drawing itself, holding, then again
      const len = Math.min(1, ((t * 0.25) % 1) * 2.2);
      const pts = [
        [cx - R * 0.3, cy],
        [cx - R * 0.07, cy + R * 0.24],
        [cx + R * 0.34, cy - R * 0.22],
      ];
      const l1 = Math.hypot(pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]);
      const l2 = Math.hypot(pts[2][0] - pts[1][0], pts[2][1] - pts[1][1]);
      let left = (l1 + l2) * len;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      const s1 = Math.min(1, left / l1);
      ctx.lineTo(pts[0][0] + (pts[1][0] - pts[0][0]) * s1, pts[0][1] + (pts[1][1] - pts[0][1]) * s1);
      left -= l1;
      if (left > 0) ctx.lineTo(pts[1][0] + ((pts[2][0] - pts[1][0]) * left) / l2, pts[1][1] + ((pts[2][1] - pts[1][1]) * left) / l2);
      ctx.strokeStyle = rgba(th.accent, 0.95);
      ctx.lineWidth = R * 0.09;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    },
  },
};

// Which light layers each story uses, so they do not all look alike.
const LAYERS = {
  siem: { bokeh: 0, dust: 120 },
  ueba: { bokeh: 0, dust: 80 },
  aiguard: { bokeh: 26, dust: 0 },
  threat: { bokeh: 0, dust: 200 },
  soar: { bokeh: 18, dust: 0 },
  graph: { bokeh: 0, dust: 60 },
  assets: { bokeh: 0, dust: 40 },
  compliance: { bokeh: 22, dust: 90 },
};

/** Build a scene for one service; call draw(ctx, w, h, t, moving) each frame. */
export function createScene(id) {
  const key = SCENES[id] ? id : 'siem';
  const th = THEMES[key];
  const scene = SCENES[key];
  const lay = LAYERS[key];
  const M = scene.init();
  const B = makeBokeh(lay.bokeh);
  const D = makeDust(lay.dust);
  const align = sceneAlign(key);
  return {
    theme: th,
    draw(ctx, w, h, t, moving) {
      scene.draw(ctx, w, h, t, th, M, moving);
      if (B.length) drawBokeh(ctx, w, h, t, th, B);
      if (D.length) drawDust(ctx, w, h, t, th, D, moving);
      drawVignette(ctx, w, h, th, align);
    },
  };
}
