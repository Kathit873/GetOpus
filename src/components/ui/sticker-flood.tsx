"use client";

import { useEffect, useRef } from "react";

const LOGO_VARIANTS = [
  {
    name: "indigo",
    bg: [15, 10, 58] as const,
    mark: [216, 210, 199] as const,
    ring: "rgba(216, 210, 199, 0.85)",
  },
  {
    name: "orange",
    bg: [255, 98, 64] as const,
    mark: [15, 10, 58] as const,
    ring: "rgba(216, 210, 199, 0.9)",
  },
  {
    name: "cream",
    bg: [216, 210, 199] as const,
    mark: [15, 10, 58] as const,
    ring: "rgba(255, 98, 64, 0.9)",
  },
] as const;

type Props = {
  /** What the liquid is made of: GetOpus logo badges or geometric shapes. */
  look?: "logos" | "stickers" | "shapes";
  /** Optional path to the GetOpus circular emblem asset. */
  logoSrc?: string;
  /** How many pieces there are, as a share of the screen they would cover packed side by side, 0 to 1. */
  fill?: number;
  /** A logo badge's size as a share of the screen's shorter side (logos mode only). */
  size?: number;
  /** The shapes' colour (shapes mode only). */
  color?: string;
  className?: string;
};

// Both looks draw instanced quads; each instance is x, y, angle and kind, positions in device pixels.
const VERT = `#version 300 es
in vec2 aCorner;
in vec4 aItem;
in float aScale;
uniform vec2 uView;
uniform float uHalf;
uniform vec2 uGrid;
out vec2 vP;
out vec2 vUv;
flat out float vKind;
void main() {
  float c = cos(aItem.z), s = sin(aItem.z);
  vec2 p = aCorner * uHalf * aScale;
  p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  vec2 at = aItem.xy + p;
  vP = aCorner;
  vKind = aItem.w;
  float col = mod(aItem.w, uGrid.x);
  float row = floor(aItem.w / uGrid.x);
  vUv = (vec2(col, row) + aCorner * 0.5 + 0.5) / uGrid;
  gl_Position = vec4(at.x / uView.x * 2.0 - 1.0, 1.0 - at.y / uView.y * 2.0, 0.0, 1.0);
}`;

// The shapes: circle, square, triangle and cross, each drawn from a distance function.
const SHAPES = `#version 300 es
precision highp float;
in vec2 vP;
in vec2 vUv;
flat in float vKind;
uniform vec3 uColor;
out vec4 o;
float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float tri(vec2 p) {
  const float k = 1.7320508;
  p.y += 0.2;
  p.x = abs(p.x) - 0.75;
  p.y = p.y + 0.75 / k;
  if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
  p.x -= clamp(p.x, -1.5, 0.0);
  return -length(p) * sign(p.y);
}
void main() {
  float d;
  if (vKind < 0.5) d = length(vP) - 0.62;
  else if (vKind < 1.5) d = box(vP, vec2(0.52)) - 0.04;
  else if (vKind < 2.5) d = tri(vP);
  else d = min(box(vP, vec2(0.78, 0.13)), box(vP, vec2(0.13, 0.78)));
  float a = 1.0 - smoothstep(-fwidth(d), fwidth(d), d);
  o = vec4(uColor, 1.0) * a;
}`;

// The stickers, sampled from one atlas.
const STICKERS = `#version 300 es
precision highp float;
in vec2 vP;
in vec2 vUv;
flat in float vKind;
uniform sampler2D uAtlas;
out vec4 o;
void main() { o = texture(uAtlas, vUv); }`;

/**
 * A screen that fills with a liquid made of small pieces. As it comes into view the pieces pour from the middle of
 * the screen into a mound that runs out across the floor, races up both walls, curls over and crashes back into a
 * pool, all from the physics alone. The pointer is a solid ball moving through it: it holds a hole open where it
 * rests, shoves what it meets along, raises waves and throws plumes. It's a particle fluid (double density
 * relaxation): each piece is pushed out of crowded spots by its neighbours, so it flows and levels like water.
 */
export function StickerFlood({ look = "logos", logoSrc = "/icon-192.png", fill = 0.3, size = 0.085, color = "#ffffff", className = "" }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = box.current!;
    const el = canvas.current!;
    const gl = el.getContext("webgl2", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const useLogos = look !== "shapes";

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn("StickerFlood shader:", gl.getShaderInfoLog(s));
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, useLogos ? STICKERS : SHAPES);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, "aCorner");
    gl.bindAttribLocation(prog, 1, "aItem");
    gl.bindAttribLocation(prog, 2, "aScale");
    gl.linkProgram(prog);
    const u = Object.fromEntries(["uView", "uHalf", "uGrid", "uAtlas", "uColor"].map((k) => [k, gl.getUniformLocation(prog, k)]));
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const corners = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, corners);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const itemBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 20, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 20, 16);
    gl.vertexAttribDivisor(2, 1);
    const probe = document.createElement("canvas").getContext("2d")!;
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    const rgb = Array.from(probe.getImageData(0, 0, 1, 1).data.slice(0, 3)).map((v) => v / 255);

    // Build a texture atlas of circular GetOpus logo tokens in brand colours (#0F0A3A, #FF6240, #D8D2C7).
    const atlas = gl.createTexture()!;
    const gridCols = 2;
    const gridRows = 2;
    const baseImg = useLogos ? new Image() : null;
    if (baseImg) {
      baseImg.decoding = "async";
      baseImg.src = logoSrc;
    }
    let ready = !useLogos;
    const paintAtlas = () => {
      if (!useLogos || !baseImg || !baseImg.complete || !baseImg.naturalWidth) return;
      const cellPx = Math.max(64, Math.ceil(half * 2 * dpr));
      const pad = Math.round(cellPx * 0.08);
      const inner = cellPx - pad * 2;

      const sample = document.createElement("canvas");
      sample.width = inner;
      sample.height = inner;
      const sg = sample.getContext("2d")!;
      sg.drawImage(baseImg, 0, 0, inner, inner);
      const raw = sg.getImageData(0, 0, inner, inner);

      const c = document.createElement("canvas");
      c.width = cellPx * gridCols;
      c.height = cellPx * gridRows;
      const g = c.getContext("2d")!;

      LOGO_VARIANTS.forEach((variant, i) => {
        const col = i % gridCols;
        const row = Math.floor(i / gridCols);
        const cx = col * cellPx + cellPx / 2;
        const cy = row * cellPx + cellPx / 2;

        const tile = document.createElement("canvas");
        tile.width = inner;
        tile.height = inner;
        const tg = tile.getContext("2d")!;
        const imgData = tg.createImageData(inner, inner);
        const srcData = raw.data;
        const dst = imgData.data;

        for (let p = 0; p < srcData.length; p += 4) {
          const a = srcData[p + 3];
          if (a === 0) continue;
          const lum = (srcData[p] + srcData[p + 1] + srcData[p + 2]) / 3;
          const mix = Math.min(1, Math.max(0, (lum - 45) / 170));
          dst[p] = Math.round(variant.bg[0] + (variant.mark[0] - variant.bg[0]) * mix);
          dst[p + 1] = Math.round(variant.bg[1] + (variant.mark[1] - variant.bg[1]) * mix);
          dst[p + 2] = Math.round(variant.bg[2] + (variant.mark[2] - variant.bg[2]) * mix);
          dst[p + 3] = a;
        }
        tg.putImageData(imgData, 0, 0);

        g.save();
        g.shadowColor = "rgba(0, 0, 0, 0.35)";
        g.shadowBlur = Math.max(2, cellPx * 0.04);
        g.shadowOffsetY = Math.max(1, cellPx * 0.025);
        g.drawImage(tile, col * cellPx + pad, row * cellPx + pad);
        g.restore();

        g.beginPath();
        g.arc(cx, cy, inner / 2 - 1, 0, Math.PI * 2);
        g.strokeStyle = variant.ring;
        g.lineWidth = Math.max(1.5, cellPx * 0.028);
        g.stroke();
      });

      gl.bindTexture(gl.TEXTURE_2D, atlas);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      ready = true;
    };

    // The pieces, as flat arrays.
    let W = 0;
    let H = 0;
    let dpr = 1;
    let half = 6; // half the drawn quad
    let gap = 18; // the spacing the fluid settles at
    let lo = 6; // how close a piece's centre can come to a wall
    let h = 43; // how far a piece feels its neighbours
    let rest = 1; // the crowding the fluid settles at
    let n = 0;
    let x = new Float32Array(0);
    let y = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let xp = new Float32Array(0);
    let yp = new Float32Array(0);
    let ang = new Float32Array(0);
    let spin = new Float32Array(0);
    let kind = new Float32Array(0);
    let crowd = new Float32Array(0);
    let age = new Float32Array(0); // steps since a piece was poured in
    let leaving = new Float32Array(0);
    let laneOf = new Float32Array(0); // the angle of the line a recycled piece leaves the pointer along // steps left before a recycled piece reappears at the pointer (0: not leaving)
    let bx = new Float32Array(0); // scratch for the viscosity pass
    let by = new Float32Array(0);
    let draw = new Float32Array(n * 5);
    let poured = 0; // how many pieces have been poured in so far
    let pouring = false;
    let cols = 1;
    let rows = 1;
    let count = new Int32Array(0);
    let start = new Int32Array(0);
    let sorted = new Int32Array(0);
    let home = new Int32Array(0);
    const nb = new Int32Array(256);
    const nw = new Float32Array(256);
    const nx = new Float32Array(256);
    const ny = new Float32Array(256);
    const nd = new Float32Array(256);

    // The values everything comes from. The fluid's push is scaled by 13 over the spacing (it was tuned at 13px).
    const STEP = 1 / 120;
    const G = 5200 * STEP * STEP; // gravity, px per step²: strong, so pieces drop fast
    const K = 0.04; // stiffness: how hard crowding pushes
    const KN = 0.12; // near stiffness: keeps neighbours from collapsing onto each other
    const PULL = 0.6; // how hard sparse spots pull back in, as a share of the push: the water holds together in sheets
    const VISC = 0.12; // viscosity: how much a piece's speed blends toward its neighbours' each step, so it flows as one
    const POUR = 0.7; // seconds the pour takes: quick, so the pressure drives the outflow up the walls
    const FRESH = 0.35 / STEP; // how long a new piece stays soft, in steps
    const GROW = 0.6 / STEP; // how long a new piece takes to grow from half size to full, in steps
    const HOLD = 4; // steps between pieces in each line of the pointer's stream (30 a second per line)
    const LINES = 4; // lines fanning out of the pointer
    const FAN = 0.42; // how far the outer lines lean from straight down, radians (about 24 degrees)
    const SPOUT_V = 420; // the gentle start along each line, px/s
    const LEAVE = 0.2 / STEP; // how long a recycled piece takes to shrink away at the bottom, in steps

    const layout = () => {
      W = host.clientWidth;
      H = host.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.max(1, Math.round(W * dpr));
      el.height = Math.max(1, Math.round(H * dpr));
      if (useLogos) {
        const sz = Math.max(34, Math.min(W, H) * size);
        half = sz * 0.62;
        gap = sz * 0.86;
        lo = sz * 0.5;
      } else {
        gap = Math.min(22, Math.max(12, Math.min(W, H) * 0.025));
        half = gap * 0.32;
        lo = gap * 0.4;
      }
      h = gap * 2.4;
      // The crowding of a piece in a hexagonal pack at the resting spacing, which the fluid holds itself to.
      rest = 0;
      for (let a = -4; a <= 4; a++)
        for (let b = -4; b <= 4; b++) {
          const q = Math.hypot((a + (b % 2) * 0.5) * gap, b * gap * 0.866) / h;
          if (q > 0 && q < 1) rest += (1 - q) ** 2;
        }
      n = Math.min(useLogos ? 600 : 3200, Math.floor((W * H * fill) / (gap * gap * 0.866)));
      cols = Math.ceil(W / h) + 1;
      rows = Math.ceil(H / h) + 1;
      count = new Int32Array(cols * rows);
      start = new Int32Array(cols * rows + 1);
      sorted = new Int32Array(n);
      home = new Int32Array(n);
      x = new Float32Array(n);
      y = new Float32Array(n);
      vx = new Float32Array(n);
      vy = new Float32Array(n);
      xp = new Float32Array(n);
      yp = new Float32Array(n);
      ang = new Float32Array(n);
      spin = new Float32Array(n);
      kind = new Float32Array(n);
      crowd = new Float32Array(n);
      age = new Float32Array(n).fill(1e6);
      leaving = new Float32Array(n);
      laneOf = new Float32Array(n);
      bx = new Float32Array(n);
      by = new Float32Array(n);
      draw = new Float32Array(n * 5);
      for (let i = 0; i < n; i++) {
        ang[i] = Math.random() * Math.PI * 2;
        // The shapes come out in order, crosses first, then squares, circles and triangles, so they end up in bands:
        // the first poured travel furthest, out to the edges.
        const f = i / n;
        kind[i] = useLogos ? (i * 7) % LOGO_VARIANTS.length : f < 0.22 ? 3 : f < 0.46 ? 1 : f < 0.73 ? 0 : 2;
      }
      if (reduced) {
        // Already pooled on the floor.
        const per = Math.max(1, Math.floor((W - gap * 0.5) / gap));
        for (let i = 0; i < n; i++) {
          const row = Math.floor(i / per);
          x[i] = xp[i] = Math.min(W - lo, lo + (i % per) * gap + (row % 2) * gap * 0.5);
          y[i] = yp[i] = H - lo - row * gap * 0.866;
        }
        poured = n;
      } else poured = 0;
      gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
      gl.bufferData(gl.ARRAY_BUFFER, draw.byteLength, gl.DYNAMIC_DRAW);
      if (useLogos && baseImg?.complete && baseImg.naturalWidth) paintAtlas();
    };

    // The pour: one fixed point, in the middle across and 70% of the way down. Each step it lets go of its share of
    // the pieces there, at rest (a hair apart, so no two start exactly on top of each other); gravity alone pulls
    // them down. Once the pile reaches the point, new pieces press into its top, and the crowding spreads the mound
    // out along the floor to the walls.
    const pourSome = () => {
      const each = Math.max(1, Math.round(n / (POUR / STEP)));
      for (let k = 0; k < each && poured < n; k++) {
        const i = poured++;
        x[i] = xp[i] = W / 2 + (Math.random() - 0.5) * gap * 0.3;
        y[i] = yp[i] = H * 0.7 + (Math.random() - 0.5) * gap * 0.3;
        vx[i] = vy[i] = 0;
        age[i] = 0;
      }
    };

    // The pointer is a solid ball moving through the liquid.
    const pointer = { x: -9999, y: -9999, lx: -9999, ly: -9999, vx: 0, vy: 0, on: false };
    // Press and hold: the pointer pours fresh pieces, a thin stream falling from it like the opening pour (at rest,
    // soft while new, never pushed up). To keep the count the same, each one is a piece recycled from the very
    // bottom of the pool: the lowest of a handful picked at random, which shrinks away there and reappears at the
    // pointer. So the pool gently cycles while the stream lands.
    let holding = false;
    let held = 0;
    const holdPour = () => {
      held++;
      // Four lines fanning out of the one point, each on its own beat so they don't fall in step.
      for (let lane = 0; lane < LINES; lane++) {
        // At most about a quarter of the pool a second goes back through the stream, so a few big stickers
        // aren't all lifted out of the pool at once; many small shapes pour at the full rate.
        const every = Math.max(HOLD, Math.round((LINES / STEP) / (n * 0.25)));
        if ((held + lane * 3) % every) continue;
        let pick = -1;
        let low = -1;
        for (let t = 0; t < 40; t++) {
          const i = (Math.random() * n) | 0;
          if (leaving[i] > 0 || age[i] < GROW) continue;
          if (y[i] > low) {
            low = y[i];
            pick = i;
          }
        }
        if (pick >= 0) {
          leaving[pick] = LEAVE;
          laneOf[pick] = ((lane - (LINES - 1) / 2) / ((LINES - 1) / 2)) * FAN;
        }
      }
    };

    // Its size follows its speed, like the glass cursor's brush: tiny while it rests (1% of the screen), widening
    // with speed to 14% on a fast flick (full at 70 px a frame), so a quick pass carves a broad channel.
    let pace = 0; // the pointer's speed, px a frame, smoothed
    const reach = () => Math.min(W, H) * (0.01 + 0.13 * Math.min(1, pace / 70)) + gap * 0.4;

    const step = () => {
      const vmax = 4000 * STEP;
      if (pouring && poured < n) pourSome();
      const m0 = poured;
      for (let i = 0; i < m0; i++) age[i]++;
      if (holding && poured === n) holdPour();
      // A recycled piece shrinks away at the bottom, then reappears at the pointer as a fresh one.
      for (let i = 0; i < m0; i++)
        if (leaving[i] > 0 && --leaving[i] <= 0) {
          leaving[i] = 0;
          // Out of the one point along its line: a gentle start at the line's angle, then gravity takes over.
          const a = laneOf[i] + (Math.random() - 0.5) * 0.04;
          x[i] = xp[i] = pointer.x;
          y[i] = yp[i] = pointer.y;
          vx[i] = Math.sin(a) * SPOUT_V * STEP;
          vy[i] = Math.cos(a) * SPOUT_V * STEP;
          age[i] = 0;
        }
      // Move, with resting friction for a piece barely moving inside the packed pool, so it can go fully still.
      for (let i = 0; i < m0; i++) {
        const slow = Math.abs(vx[i]) + Math.abs(vy[i]);
        const keep = slow < 0.6 && crowd[i] > rest * 0.85 ? 0.8 : 0.999;
        vx[i] *= keep;
        vy[i] = vy[i] * keep + G;
        const v = Math.hypot(vx[i], vy[i]);
        if (v > vmax) {
          vx[i] *= vmax / v;
          vy[i] *= vmax / v;
        }
        xp[i] = x[i];
        yp[i] = y[i];
        x[i] += vx[i];
        y[i] += vy[i];
      }
      // Sort into the grid, one cell per interaction radius.
      count.fill(0);
      for (let i = 0; i < m0; i++) {
        const c = Math.min(cols - 1, Math.max(0, (x[i] / h) | 0)) + Math.min(rows - 1, Math.max(0, (y[i] / h) | 0)) * cols;
        home[i] = c;
        count[c]++;
      }
      start[0] = 0;
      for (let c = 0; c < cols * rows; c++) start[c + 1] = start[c] + count[c];
      count.fill(0);
      for (let i = 0; i < m0; i++) sorted[start[home[i]] + count[home[i]]++] = i;
      // Double density relaxation.
      const h2 = h * h;
      const touch = gap * 0.8;
      const scale = 0.5 * h * (13 / gap);
      const cap = gap * 0.2;
      for (let i = 0; i < m0; i++) {
        const cx = home[i] % cols;
        const cy = (home[i] / cols) | 0;
        let rho = 0;
        let rhoN = 0;
        let m = 0;
        for (let yy = cy - 1; yy <= cy + 1; yy++) {
          if (yy < 0 || yy >= rows) continue;
          for (let xx = cx - 1; xx <= cx + 1; xx++) {
            if (xx < 0 || xx >= cols) continue;
            const c = xx + yy * cols;
            for (let a = start[c]; a < start[c + 1]; a++) {
              const j = sorted[a];
              if (j === i) continue;
              const dx = x[j] - x[i];
              const dy = y[j] - y[i];
              const q2 = (dx * dx + dy * dy) / h2;
              if (q2 >= 1 || q2 < 1e-9) continue;
              const q = Math.sqrt(q2);
              const w = 1 - q;
              rho += w * w;
              rhoN += w * w * w;
              if (m < 256) {
                const d = q * h;
                nb[m] = j;
                nw[m] = w;
                nx[m] = dx / d;
                ny[m] = dy / d;
                nd[m] = d;
                m++;
              }
            }
          }
        }
        crowd[i] = rho;
        const P = (rho > rest ? K : K * PULL) * (rho - rest);
        const PN = KN * rhoN;
        let sx = 0;
        let sy = 0;
        for (let k = 0; k < m; k++) {
          const w = nw[k];
          let D = (P * w + PN * w * w) * scale;
          if (nd[k] < touch) D += (touch - nd[k]) * 0.25;
          // A freshly poured piece is soft: its push fades in over its first third of a second, so the pieces
          // let go at the spout overlap into a dense clump and gravity draws them down, instead of the crowding
          // firing them out like a firework.
          const j0 = nb[k];
          const soft = Math.min(age[i], age[j0]) / FRESH;
          if (soft < 1) {
            D *= soft * soft;
            // Fresh pieces don't pull each other together either, so the lines of a pour keep their own paths.
            if (D < 0) D = 0;
          }
          // No single push moves a piece more than a fifth of the spacing in a step, so a crowded spot (like the
          // pour) relieves itself over a few steps and swells, rather than firing pieces across the screen.
          if (D > cap) D = cap;
          else if (D < -cap) D = -cap;
          const j = nb[k];
          // A fresh piece at the spout can be pushed sideways or down, never up, so the pour spills out and down
          // instead of bursting in every direction.
          const jy = ny[k] * D;
          x[j] += nx[k] * D;
          y[j] += age[j] < FRESH && jy < 0 ? 0 : jy;
          sx -= nx[k] * D;
          sy -= ny[k] * D;
        }
        if (age[i] < FRESH && sy < 0) sy = 0;
        // And no piece is shoved more than half a spacing in all, however crowded.
        const st = Math.hypot(sx, sy);
        if (st > gap * 0.5) {
          sx *= (gap * 0.5) / st;
          sy *= (gap * 0.5) / st;
        }
        x[i] += sx;
        y[i] += sy;
      }
      // The ball, then the walls, the ceiling and the floor.
      const pr = reach();
      const sxp = pointer.x - pointer.lx;
      const syp = pointer.y - pointer.ly;
      const sl = sxp * sxp + syp * syp;
      for (let i = 0; i < m0; i++) {
        // The ball leaves fresh pieces alone, so letting go of a pour doesn't blast the stream at the spout.
        if (pointer.on && !holding && age[i] > FRESH) {
          const t = sl > 0 ? Math.min(1, Math.max(0, ((x[i] - pointer.lx) * sxp + (y[i] - pointer.ly) * syp) / sl)) : 1;
          const px = pointer.lx + sxp * t;
          const py = pointer.ly + syp * t;
          const dx = x[i] - px;
          const dy = y[i] - py;
          const d = Math.hypot(dx, dy) || 1e-3;
          if (d < pr) {
            x[i] = px + (dx / d) * pr;
            y[i] = py + (dy / d) * pr;
          }
        }
        if (x[i] < lo) x[i] = lo;
        else if (x[i] > W - lo) x[i] = W - lo;
        if (y[i] < lo) y[i] = lo;
        else if (y[i] > H - lo) y[i] = H - lo;
        vx[i] = x[i] - xp[i];
        vy[i] = y[i] - yp[i];
        const sp = Math.hypot(vx[i], vy[i]);
        if (sp > vmax) {
          vx[i] *= vmax / sp;
          vy[i] *= vmax / sp;
        }
        spin[i] += (vx[i] * 0.02 - spin[i]) * 0.1;
        ang[i] += spin[i];
      }
      // Viscosity: each piece's speed blends a little toward its neighbours' (weighted by closeness), so a splash
      // travels as one connected sheet instead of scattering into separate droplets.
      for (let i = 0; i < m0; i++) {
        const cx = home[i] % cols;
        const cy = (home[i] / cols) | 0;
        let ax = 0;
        let ay = 0;
        let wt = 0;
        for (let yy = cy - 1; yy <= cy + 1; yy++) {
          if (yy < 0 || yy >= rows) continue;
          for (let xx = cx - 1; xx <= cx + 1; xx++) {
            if (xx < 0 || xx >= cols) continue;
            const c = xx + yy * cols;
            for (let a = start[c]; a < start[c + 1]; a++) {
              const j = sorted[a];
              if (j === i) continue;
              const q = Math.hypot(x[j] - x[i], y[j] - y[i]) / h;
              if (q >= 1) continue;
              const w = 1 - q;
              ax += vx[j] * w;
              ay += vy[j] * w;
              wt += w;
            }
          }
        }
        // Fresh pieces keep their own speed, so the lines of a pour hold their paths until they land.
        if (wt > 0 && age[i] > FRESH) {
          bx[i] = vx[i] + (ax / wt - vx[i]) * VISC;
          by[i] = vy[i] + (ay / wt - vy[i]) * VISC;
        } else {
          bx[i] = vx[i];
          by[i] = vy[i];
        }
      }
      for (let i = 0; i < m0; i++) {
        vx[i] = bx[i];
        vy[i] = by[i];
      }
    };

    const show = () => {
      gl.viewport(0, 0, el.width, el.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      if (!ready || !poured) return;
      for (let i = 0; i < poured; i++) {
        // Size: a piece is let go at about half size and grows to full as it gets moving, and a fast piece swells a
        // little with its speed, so a quick pass of the pointer makes the water it throws briefly bigger.
        const t = Math.min(1, age[i] / GROW);
        const grow = 0.5 + 0.5 * t * t * (3 - 2 * t);
        const speed = Math.hypot(vx[i], vy[i]) / STEP;
        const swell = 1 + Math.min(0.75, speed / 2000);
        draw[i * 5] = x[i] * dpr;
        draw[i * 5 + 1] = y[i] * dpr;
        draw[i * 5 + 2] = ang[i];
        draw[i * 5 + 3] = kind[i];
        draw[i * 5 + 4] = grow * swell * (leaving[i] > 0 ? leaving[i] / LEAVE : 1);
      }
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, itemBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, draw, 0, poured * 5);
      if (useLogos) {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, atlas);
        gl.uniform1i(u.uAtlas, 0);
      } else gl.uniform3f(u.uColor, rgb[0], rgb[1], rgb[2]);
      gl.uniform2f(u.uView, el.width, el.height);
      gl.uniform1f(u.uHalf, half * dpr);
      gl.uniform2f(u.uGrid, gridCols, gridRows);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, poured);
    };

    // The loop runs while anything moves and sleeps once the pool is still and the pointer has rested.
    let raf = 0;
    let running = false;
    let visible = false;
    let then = 0;
    let carry = 0;
    let calm = 0;
    let lastMove = 0;
    let disposed = false;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      carry += dt;
      const total = Math.max(1, Math.min(4, Math.round(carry / STEP)));
      pace += (Math.hypot(pointer.x - pointer.lx, pointer.y - pointer.ly) - pace) * 0.35;
      const fromX = pointer.lx;
      const fromY = pointer.ly;
      const toX = pointer.x;
      const toY = pointer.y;
      let steps = 0;
      while (carry >= STEP && steps < 4) {
        pointer.lx = fromX + ((toX - fromX) * steps) / total;
        pointer.ly = fromY + ((toY - fromY) * steps) / total;
        pointer.x = fromX + ((toX - fromX) * (steps + 1)) / total;
        pointer.y = fromY + ((toY - fromY) * (steps + 1)) / total;
        step();
        carry -= STEP;
        steps++;
      }
      if (steps === 4) carry = 0;
      pointer.x = pointer.lx = toX;
      pointer.y = pointer.ly = toY;
      show();
      let fast = 0;
      for (let i = 0; i < poured; i += 3) fast = Math.max(fast, Math.abs(vx[i]) + Math.abs(vy[i]));
      calm = fast < 0.3 && poured === n ? calm + dt : 0;
      if (!visible || (calm > 1 && now - lastMove > 1500 && !holding)) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (running || !visible || disposed || !ready) return;
      running = true;
      calm = 0;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      const b = host.getBoundingClientRect();
      const px = e.clientX - b.left;
      const py = e.clientY - b.top;
      if (!pointer.on) {
        pointer.lx = px;
        pointer.ly = py;
      }
      pointer.x = px;
      pointer.y = py;
      pointer.on = true;
      lastMove = performance.now();
      wake();
    };
    const onDown = (e: PointerEvent) => {
      onMove(e);
      if (e.button !== 0 && e.pointerType === "mouse") return;
      holding = true;
      wake();
    };
    const onLeave = () => {
      pointer.on = false;
      holding = false;
    };
    const onUp = (e: PointerEvent) => {
      holding = false;
      if (e.pointerType === "touch") onLeave();
    };
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerdown", onDown);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerup", onUp);

    // The pour starts the first time the screen is well in view, as you arrive at it.
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !pouring && !reduced && ready) {
          pouring = true;
          lastMove = performance.now();
        }
        if (visible && !reduced) wake();
        else if (visible) show();
      },
      { threshold: 0.35 },
    );
    io.observe(host);
    let timer = 0;
    let first = true;
    const ro = new ResizeObserver(() => {
      if (first) {
        first = false;
        return;
      }
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        layout();
        if (pouring) poured = reduced ? n : 0;
        show();
        wake();
      }, 150);
    });
    ro.observe(host);

    layout();
    show();
    if (useLogos && baseImg)
      baseImg.decode().catch(() => undefined).then(() => {
        if (disposed) return;
        paintAtlas();
        show();
        if (visible && !reduced) {
          pouring = true;
          lastMove = performance.now();
          wake();
        }
      });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      io.disconnect();
      ro.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerdown", onDown);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerup", onUp);
      gl.deleteTexture(atlas);
      gl.deleteBuffer(corners);
      gl.deleteBuffer(itemBuf);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [look, logoSrc, fill, size, color]);

  return (
    <div ref={box} className={`relative h-svh w-full touch-none overflow-hidden select-none ${className}`}>
      <canvas ref={canvas} role="img" aria-label="Interactive GetOpus brand pool where logo badges pour and flow like liquid" className="absolute inset-0 size-full" />

    </div>
  );
}

export default StickerFlood;
