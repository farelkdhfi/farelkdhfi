import { DROPS, fragment, vertex } from './shader';

/** Render scale per CSS pixel. Steps down when frames take too long. */
const QUALITY = [1.5, 1.1, 0.85, 0.6];

const TAU = Math.PI * 2;
const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
const mix = (a, b, t) => a + (b - a) * t;
const damp = (from, to, speed, delta) => mix(from, to, 1 - Math.exp(-speed * delta));
const smooth = (t) => t * t * (3 - 2 * t);

/* Each form lists the drops as [x, y, z, radius]. */
const FORMS = {
  // A ribbon with one long wave.
  interface: Array.from({ length: DROPS }, (_, i) => {
    const t = (i / (DROPS - 1)) * 2 - 1;
    return [t * 1.42, Math.sin(t * 2.9) * 0.6, Math.cos(t * 2.4) * 0.3, 0.54 - t * t * 0.2];
  }),
  // One centre, seven connections.
  api: [
    [0, 0, 0, 0.66], [1.25, 0.35, 0.2, 0.27], [0.55, 1.2, -0.2, 0.31], [-0.6, 1.12, 0.35, 0.24],
    [-1.28, 0.2, -0.2, 0.32], [-0.85, -0.95, 0.3, 0.27], [0.2, -1.28, -0.1, 0.25], [1.02, -0.85, 0.1, 0.33],
  ],
  // Three separate layers, stacked.
  data: [
    [-0.34, 1.08, 0, 0.36], [0.34, 1.08, 0, 0.36], [-0.7, 0, 0, 0.38], [0, 0, 0, 0.38],
    [0.7, 0, 0, 0.38], [-0.7, -1.1, 0, 0.38], [0, -1.1, 0, 0.38], [0.7, -1.1, 0, 0.38],
  ],
  // A closed loop.
  delivery: Array.from({ length: DROPS }, (_, i) => [
    Math.cos((i / DROPS) * TAU) * 1.14, Math.sin((i / DROPS) * TAU) * 1.14, 0, 0.36 + 0.04 * Math.sin(i * 2.1),
  ]),
  // A strand winding around one axis.
  twist: Array.from({ length: DROPS }, (_, i) => {
    const t = (i / (DROPS - 1)) * 2 - 1;
    return [Math.cos(t * 4.4) * 0.66, t * 1.38, Math.sin(t * 4.4) * 0.66, 0.42 - t * t * 0.14];
  }),
  // Everything gathered in one body.
  rest: [
    [0, 0, 0, 0.98], [0.5, 0.35, 0.2, 0.5], [-0.55, -0.25, 0.25, 0.5], [0.2, -0.6, 0.1, 0.4],
    [-0.3, 0.6, -0.1, 0.4], [1.62, 0.95, 0, 0.13], [-1.6, 0.75, 0, 0.1], [1.35, -1.15, 0, 0.16],
  ],
};

/** How crisply the drops of a form stay apart; lower fuses them more. */
const BLEND = { api: 7.5, data: 8, delivery: 4 };

/** The hero: a long pull of metal with drops leaving and rejoining it. */
const pull = (time, reach) => [
  [1.15 * reach + Math.sin(time * 0.31) * 0.22, 0.08 + Math.sin(time * 0.43) * 0.12, 0, 0.92],
  [0.05 * reach + Math.sin(time * 0.37 + 1) * 0.35, -0.1 + Math.cos(time * 0.39) * 0.2, 0.2, 0.66],
  [-1.05 * reach + Math.sin(time * 0.29 + 2) * 0.4, 0.12 + Math.sin(time * 0.47 + 1) * 0.22, 0, 0.54],
  [-2.05 * reach + Math.sin(time * 0.33 + 4) * 0.45, -0.08 + Math.cos(time * 0.41 + 2) * 0.26, 0.1, 0.36],
  [2.3 * reach + Math.sin(time * 0.4 + 3) * 0.5, 0.34 + Math.sin(time * 0.52) * 0.3, 0, 0.36],
  [2.95 * reach + Math.sin(time * 0.35) * 0.35, -0.42 + Math.sin(time * 0.6 + 2) * 0.24, 0.1, 0.17],
  [-2.95 * reach + Math.sin(time * 0.38 + 1) * 0.3, 0.32 + Math.cos(time * 0.55) * 0.24, 0, 0.13],
];

/** Shared by every canvas on the page, so one slow stage spares the others. */
let level = 0;

export const createLiquid = ({ stage, mode, tone, reducedMotion }) => {
  const canvas = document.createElement('canvas');
  canvas.className = 'liquid-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
  if (!gl) throw new Error('WebGL 2 is unavailable');

  const program = gl.createProgram();
  [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('The liquid shader failed to compile');
  gl.useProgram(program);
  gl.bindVertexArray(gl.createVertexArray());
  const uniform = Object.fromEntries(
    ['Resolution', 'Half', 'Time', 'Blend', 'Ripple', 'White', 'Drops'].map((name) => [
      name,
      gl.getUniformLocation(program, `u${name}`),
    ]),
  );

  /* ---------- state ---------- */
  const wide = mode === 'hero' || mode === 'work';
  let visible = false;
  const drops = new Float32Array(DROPS * 4);
  const pointer = { x: 0, y: 0, inside: false };
  const lens = { x: 0, y: 0, size: 0 };
  let active = null;
  let frame = 0;
  let last = 0;
  // Each stage starts at its own moment, so no two look alike.
  let time = { hero: 14, work: 41, experience: 7, contact: 22 }[mode] ?? 14;
  let ripple = 0;
  let blend = 5;
  let half = 1.7;
  let aspect = 1;
  let applied = 0;

  const target = () => {
    if (wide) {
      const reach = clamp(aspect * 0.44, 0.42, 1);
      const list = pull(time, reach);
      const scale = mix(0.86, 1, clamp((aspect - 0.8) / 1.2, 0, 1));
      const { top, height } = stage.getBoundingClientRect();
      const leaving = reducedMotion ? 0 : clamp(-top / height, 0, 1);
      // Centre the body in the space below the 64px navigation bar.
      const lower = mode === 'hero' ? (64 / height) * half : 0;
      return list
        .map(([x, y, z, r], i) => [x * (1 + leaving * 0.35), y - lower - leaving * (0.3 + (i % 3) * 0.55), z, r * scale])
        // The last drop belongs to the visitor: it follows the pointer.
        .concat([[lens.x, lens.y, 0.35, 0.34 * lens.size * scale]]);
    }
    const form = FORMS[{ about: active ?? 'rest', experience: 'twist' }[mode] ?? 'rest'];
    const turn = (mode === 'experience' ? time * 0.32 : Math.sin(time * 0.24) * 0.62) + (pointer.x - 0.5) * 0.5;
    const lean = Math.sin(time * 0.19) * 0.16 + 0.12;
    let gather = 1;
    if (mode === 'contact' && !reducedMotion) {
      const { top, height } = stage.getBoundingClientRect();
      gather = mix(2.1, 1, smooth(clamp((window.innerHeight - top) / height, 0, 1)));
    }
    return form.map(([x, y, z, r], i) => {
      const wx = (x + Math.sin(time * 0.5 + i * 1.7) * 0.07) * gather;
      const wy = (y + Math.cos(time * 0.43 + i * 2.3) * 0.07) * gather;
      const rx = wx * Math.cos(turn) + z * Math.sin(turn);
      const rz = z * Math.cos(turn) - wx * Math.sin(turn);
      return [rx, wy * Math.cos(lean) - rz * Math.sin(lean), rz * Math.cos(lean) + wy * Math.sin(lean), r];
    });
  };

  const render = (delta, snap = false) => {
    const follow = wide && pointer.inside;
    lens.x = damp(lens.x, (pointer.x * 2 - 1) * half * aspect, 3.2, delta);
    lens.y = damp(lens.y, (1 - pointer.y * 2) * half, 3.2, delta);
    lens.size = damp(lens.size, follow ? 1 : 0, 3, delta);
    ripple = damp(ripple, 0, 1.8, delta);
    blend = snap ? 5 : damp(blend, BLEND[active] ?? 5, 3, delta);

    const next = target();
    for (let i = 0; i < DROPS; i += 1) {
      // Drops arrive at slightly different speeds, which reads as viscosity.
      const speed = wide || mode === 'experience' ? 9 : 2.1 + (i % 4) * 0.55;
      for (let c = 0; c < 4; c += 1) {
        const index = i * 4 + c;
        drops[index] = snap ? next[i][c] : damp(drops[index], next[i][c], speed, delta);
      }
    }

    gl.uniform2f(uniform.Resolution, canvas.width, canvas.height);
    gl.uniform1f(uniform.Half, half);
    gl.uniform1f(uniform.Time, time);
    gl.uniform1f(uniform.Blend, blend);
    gl.uniform1f(uniform.Ripple, ripple);
    gl.uniform1i(uniform.White, tone === 'dark' ? 1 : 0);
    gl.uniform4fv(uniform.Drops, drops);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    applied = level;
    const scale = Math.min(window.devicePixelRatio, QUALITY[level]);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    aspect = width / height;
    // Half the visible height, in the same units as the drops.
    // The strand is tall and narrow, so it can fill a tall, narrow stage.
    if (mode === 'experience') half = Math.max(2.1, 1.35 / aspect);
    else half = wide ? Math.max(2.05, 1.95 / aspect) : Math.max(2.25, 2.2 / aspect);
    render(0, reducedMotion);
  };

  /* ---------- loop ---------- */
  let sampled = 0;
  let spent = 0;
  /** Steps quality down when a run of frames averages under about 45 fps. */
  const watch = (elapsed) => {
    if (elapsed > 400 || level === QUALITY.length - 1 || canvas.dataset.lock) return;
    sampled += 1;
    if (sampled > 15) spent += elapsed;
    if (sampled < 55) return;
    const average = spent / (sampled - 15);
    sampled = 15;
    spent = 0;
    if (average <= 22) return;
    level = Math.min(applied + 1, QUALITY.length - 1);
  };

  const tick = (stamp) => {
    frame = requestAnimationFrame(tick);
    const elapsed = Math.max(stamp - last, 0);
    last = stamp;
    if (applied !== level) resize();
    canvas.dataset.quality = String(level);
    const delta = Math.min(elapsed / 1000, 0.05);
    time += delta;
    render(delta);
    watch(elapsed);
    canvas.dataset.ready = 'true';
  };

  const start = () => {
    if (frame || !visible || document.hidden) return;
    if (reducedMotion) {
      render(0, true);
      canvas.dataset.ready = 'true';
      return;
    }
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const observer = new ResizeObserver(resize);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  /* ---------- interaction ---------- */
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (event) => {
        const rect = stage.getBoundingClientRect();
        pointer.x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        pointer.y = (event.clientY - rect.top) / rect.height;
        pointer.inside = pointer.y > 0 && pointer.y < 1;
        pointer.y = clamp(pointer.y, 0, 1);
      },
      { passive: true },
    );
  }
  canvas.addEventListener('click', () => {
    if (!reducedMotion) ripple = 1;
  });

  stage.appendChild(canvas);
  observer.observe(stage);
  resize();
  render(0, true);

  return {
    canvas,
    show() {
      visible = true;
      start();
    },
    hide() {
      visible = false;
      stop();
    },
    setActive(layer) {
      active = layer;
      if (reducedMotion) render(0, true);
    },
  };
};
