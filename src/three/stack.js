/**
 * "The Stack": the portfolio's single 3D object.
 *
 * Three plates (interface, API, data) on four posts (testing and delivery),
 * wired up as a marble run: see journey.js for what the balls mean. One
 * renderer and one canvas are shared by every section; the canvas element is
 * moved into whichever stage is on screen.
 */
import {
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DynamicDrawUsage,
  Float32BufferAttribute,
  Group,
  InstancedMesh,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Raycaster,
  Scene,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import {
  apiTracks,
  BALL,
  BUTTON,
  createJourney,
  INLET,
  interfaceTrack,
  OUTLETS,
  ROUTER,
} from './journey';
import { glyphs, merge, plate, rails } from './shapes';

const SIZE = 3.4;
const THICKNESS = 0.3;
const POST_OFFSET = 1.36;
const RAIL_Y = THICKNESS + 0.03;
const BALL_Y = THICKNESS + BALL + 0.02;
const DRUM_TOP = THICKNESS + 0.14;

/** Bottom to top, matching the layer ids used by the skills section. */
const LAYERS = ['data', 'api', 'interface'];

/** How far apart the plates sit once each section has settled. */
const REST = { hero: 0.62, about: 1.05, contact: 0.16 };

const THEMES = {
  light: {
    cobalt: '#1f3fd6', ceramic: '#e9ecf3', glass: '#b3c4ff', dim: '#d5d9e2', rail: '#8d96a8',
    pale: '#a9bbff', strong: '#1f3fd6', ink: '#232733', env: 0.62, key: 1.9, ground: '#0a1030', shadow: 0.26,
  },
  dark: {
    cobalt: '#2f52f2', ceramic: '#e6e9f1', glass: '#a9bbff', dim: '#3c4358', rail: '#aab3c6',
    pale: '#a9bbff', strong: '#3a5cff', ink: '#e6e9f1', env: 0.42, key: 1.8, ground: '#2f52f2', shadow: 0.24,
  },
};

/**
 * Icons around the object. `spot` is a fraction of the visible area, `depth`
 * sets how strongly each one drifts, and `layer` is when it shows in skills.
 */
const ICONS = [
  { glyph: 'code', spot: [-0.7, 0.66], depth: 1.5, size: 1.05, tone: 'strong', layer: 'interface', turn: 0.35, home: true },
  { glyph: 'cursor', spot: [0.74, 0.62], depth: 0.8, size: 0.8, tone: 'ink', layer: 'interface', turn: -0.3, home: true },
  { glyph: 'braces', spot: [0.76, -0.62], depth: 1.9, size: 1, tone: 'pale', layer: 'api', turn: -0.35, home: true },
  { glyph: 'branch', spot: [-0.76, -0.6], depth: 1.1, size: 0.85, tone: 'strong', layer: 'delivery', turn: 0.3, home: true },
  { glyph: 'database', spot: [-0.74, 0.62], depth: 1.2, size: 0.85, tone: 'strong', layer: 'data', turn: 0.3, home: false },
];

/** Applied in order, one step at a time, when frames take too long. */
const QUALITY = [
  { pixels: 1.75, shadows: true },
  { pixels: 1.25, shadows: true },
  { pixels: 1, shadows: false },
];

const softDisc = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.45, 'rgba(255,255,255,0.5)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
};

/** A ball with a pale band, so its rolling is visible. */
const ballGeometry = () => {
  const geometry = new SphereGeometry(BALL, 24, 18);
  const { position } = geometry.attributes;
  const colors = [];
  for (let i = 0; i < position.count; i += 1) {
    const band = Math.abs(position.getY(i)) < BALL * 0.26;
    colors.push(...(band ? [1, 1, 1] : [0.012, 0.05, 0.67]));
  }
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
  return geometry;
};

export const createStack = ({ reducedMotion }) => {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const canvas = renderer.domElement;
  canvas.className = 'stack-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const key = new DirectionalLight('#ffffff', 2);
  key.position.set(-3.5, 7, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 4;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -3.4, right: 3.4, top: 3.4, bottom: -3.4, near: 1, far: 14 });
  scene.add(key);

  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  const direction = new Vector3(0, 0.66, 1).normalize();

  /* ---------- materials ---------- */
  const glossy = (options) => new MeshStandardMaterial({ roughness: 0.34, ...options });
  const material = {
    data: glossy(),
    api: glossy({ roughness: 0.46 }),
    // Plain alpha rather than real transmission: that needs a second render of
    // the whole scene, and it blurs the balls rolling underneath.
    interface: glossy({ roughness: 0.16, transparent: true, opacity: 0.46, depthWrite: false }),
    ceramic: glossy({ roughness: 0.42 }),
    accent: glossy({ roughness: 0.3 }),
    router: glossy({ roughness: 0.3 }),
    rail: new MeshStandardMaterial({ roughness: 0.3, metalness: 0.7 }),
    post: new MeshStandardMaterial({ roughness: 0.28, metalness: 0.9 }),
    drum: glossy({ roughness: 0.42 }),
    ball: glossy({ roughness: 0.22, vertexColors: true }),
    strong: glossy({ roughness: 0.26 }),
    pale: glossy({ roughness: 0.26 }),
    ink: glossy({ roughness: 0.55 }),
  };

  const rig = new Group();
  scene.add(rig);

  const add = (parent, geometry, meshMaterial, casts = true) => {
    const mesh = new Mesh(geometry, meshMaterial);
    mesh.castShadow = casts;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const addInstances = (parent, geometry, meshMaterial, count) => {
    const mesh = new InstancedMesh(geometry, meshMaterial, count);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    parent.add(mesh);
    return mesh;
  };

  /* ---------- plates ---------- */
  const hole = 0.17;
  const holes = {
    data: [],
    api: OUTLETS.map(({ x, z }) => ({ x, z, r: hole })),
    interface: [{ ...INLET, r: hole }],
  };
  const layers = {};
  const slabs = LAYERS.map((id) => {
    layers[id] = new Group();
    rig.add(layers[id]);
    // Glass should tint what is below it, not black it out.
    const slab = add(layers[id], plate(SIZE, SIZE, THICKNESS, 0.52, 0.045, holes[id]), material[id], id !== 'interface');
    slab.userData.layer = id;
    return slab;
  });
  const rim = ({ x, z }) => new TorusGeometry(hole + 0.02, 0.024, 10, 32).rotateX(Math.PI / 2).translate(x, THICKNESS, z);

  /* Interface: a small page with a button, cards, and a live chart. */
  const relief = (w, d, x, z, height = 0.07) =>
    plate(w, d, height, Math.min(w, d, 0.36) * 0.32, 0.018).translate(x, THICKNESS, z);
  add(
    layers.interface,
    merge([
      relief(2.1, 0.2, 0, -1.2),
      relief(1.5, 1.24, -0.42, -0.28),
      relief(0.72, 0.54, 0.86, -0.63),
      relief(0.72, 0.54, 0.86, 0.07),
    ]),
    material.ceramic,
    false,
  );
  add(layers.interface, rim(INLET), material.accent, false);
  add(layers.interface, merge(rails(interfaceTrack, RAIL_Y, hole)), material.rail, false);
  const button = add(layers.interface, plate(0.66, 0.4, 0.14, 0.15, 0.03), material.accent);
  button.position.set(BUTTON.x, THICKNESS, BUTTON.z);
  const bars = addInstances(layers.interface, new BoxGeometry(0.17, 1, 0.17).translate(0, 0.5, 0), material.accent, 4);

  /* API: one inlet, a router, three routes. */
  add(layers.api, merge(apiTracks.flatMap((path) => rails(path, RAIL_Y, hole))), material.rail, false);
  add(layers.api, merge(OUTLETS.map(rim)), material.accent, false);
  const router = add(layers.api, new CylinderGeometry(0.25, 0.25, 0.05, 40), material.router, false);
  router.position.set(ROUTER.x, THICKNESS + 0.012, ROUTER.z);

  /* Data: rows of storage drums. The first three sit under the outlets. */
  const drumSpots = [-1.02, -0.06, 0.9].flatMap((x) => OUTLETS.map(({ z }) => ({ x, z })));
  const drums = addInstances(layers.data, new CylinderGeometry(0.31, 0.31, 0.14, 40), material.drum, drumSpots.length);

  /* Posts and rings. Rings 0-3 rest on top; the rest carry responses. */
  const corners = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].map(([x, z]) => ({ x: x * POST_OFFSET, z: z * POST_OFFSET }));
  const posts = add(
    rig,
    merge(corners.map(({ x, z }) => new CylinderGeometry(0.055, 0.055, 1, 20).translate(x, 0, z))),
    material.post,
  );
  const RINGS = 10;
  const rings = addInstances(rig, new TorusGeometry(0.1, 0.042, 12, 30).rotateX(Math.PI / 2), material.accent, RINGS);
  const BALLS = 6;
  const balls = addInstances(rig, ballGeometry(), material.ball, BALLS);

  const ground = new Mesh(
    new PlaneGeometry(5.8, 5.8).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: softDisc(), transparent: true, depthWrite: false, toneMapped: false }),
  );
  rig.add(ground);

  /* ---------- floating icons ---------- */
  const sky = new Group();
  scene.add(sky);
  const icons = ICONS.map((icon, index) => {
    const mesh = add(sky, glyphs[icon.glyph](), material[icon.tone], false);
    mesh.receiveShadow = false;
    return { ...icon, mesh, index, shown: 0 };
  });

  /* ---------- state ---------- */
  const journey = createJourney();
  const each = (value) => ({ data: value, api: value, interface: value });
  const now = { open: 1.2, yaw: 0, tilt: 0, delivery: 0, scroll: 0, lift: each(0), dim: each(0), bars: [0, 0, 0, 0] };
  const goal = { open: REST.hero };
  const pointer = { x: 0, y: 0 };
  const view = { width: 1, height: 1 };
  let stage = null;
  let mode = 'hero';
  let active = null;
  let theme = THEMES.light;
  let frame = 0;
  let last = 0;
  let time = 0;
  let distance = 12;
  let scroll = 0;

  const matrix = new Matrix4();
  const position = new Vector3();
  const scale = new Vector3();
  const still = new Quaternion();
  const spin = new Quaternion();
  const axis = new Vector3();
  const color = new Color();
  const cobalt = new Color();
  const ceramic = new Color();
  const dimColor = new Color();

  const place = (mesh, index, x, y, z, sx, sy = sx, sz = sx, rotation = still) => {
    matrix.compose(position.set(x, y, z), rotation, scale.set(sx, sy, sz));
    mesh.setMatrixAt(index, matrix);
  };

  const layout = () => {
    const gap = 0.2 + now.open * 0.62;
    let y = 0;
    LAYERS.forEach((id, index) => {
      if (index > 0) y += THICKNESS + gap + (now.lift[id] + now.lift[LAYERS[index - 1]]) * 0.24;
      layers[id].position.y = y;
    });
    const height = y + THICKNESS;
    posts.scale.y = height + 0.26;
    posts.position.y = height / 2;
    ground.position.y = -0.34;
    rig.position.y = -height / 2;
    return height;
  };

  const draw = (height) => {
    const { state } = journey;
    const base = {
      interface: layers.interface.position.y + BALL_Y,
      api: layers.api.position.y + BALL_Y,
      data: layers.data.position.y + DRUM_TOP + BALL,
    };

    for (let i = 0; i < BALLS; i += 1) {
      const ball = state.balls[i];
      if (!ball) {
        place(balls, i, 0, 0, 0, 0);
      } else {
        const y = {
          interface: base.interface + ball.hop,
          toApi: base.interface - ball.fall,
          api: base.api + ball.hop,
          toData: base.api - ball.fall,
          stored: base.data - ball.sink * BALL * 2,
        }[ball.phase];
        // Turn the ball around the axis across its direction of travel.
        ball.spin ??= new Quaternion().setFromAxisAngle(axis.set(1, 0, 0), 0.5);
        const dx = ball.x - (ball.px ?? ball.x);
        const dz = ball.z - (ball.pz ?? ball.z);
        const moved = Math.hypot(dx, dz);
        if (moved > 0.0001 && moved < 0.5) {
          ball.spin.premultiply(spin.setFromAxisAngle(axis.set(dz / moved, 0, -dx / moved), moved / BALL));
        }
        ball.px = ball.x;
        ball.pz = ball.z;
        place(balls, i, ball.x, y, ball.z, ball.scale, ball.scale, ball.scale, ball.spin);
      }
    }
    balls.instanceMatrix.needsUpdate = true;

    const thick = 1 + now.delivery * 0.35;
    corners.forEach(({ x, z }, i) => {
      place(rings, i, x, height + 0.04, z, thick + state.arrival[i] * 0.55, thick + state.arrival[i] * 0.3);
    });
    for (let i = 0; i < RINGS - 4; i += 1) {
      const response = state.responses[i];
      if (!response || response.progress < 0) {
        place(rings, i + 4, 0, 0, 0, 0);
      } else {
        const p = response.progress;
        const corner = corners[response.post];
        const climb = p * p * (3 - 2 * p);
        place(rings, i + 4, corner.x, MathUtils.lerp(THICKNESS + 0.05, height + 0.04, climb), corner.z, thick * Math.min(1, p * 8));
      }
    }
    rings.instanceMatrix.needsUpdate = true;

    now.bars.forEach((value, i) => place(bars, i, -0.92 + i * 0.333, THICKNESS + 0.07, -0.22, 1, 0.04 + value * 0.46, 1));
    bars.instanceMatrix.needsUpdate = true;

    drumSpots.forEach(({ x, z }, i) => {
      const hit = state.stored[i] ?? 0;
      place(drums, i, x, THICKNESS + 0.07 - hit * 0.02, z, 1 + hit * 0.1, 1 - hit * 0.25, 1 + hit * 0.1);
      drums.setColorAt(i, color.copy(ceramic).lerp(cobalt, Math.min(1, hit * 1.2)));
    });
    drums.instanceMatrix.needsUpdate = true;
    drums.instanceColor.needsUpdate = true;

    button.scale.y = 1 - state.press * 0.6;
    router.scale.set(1 + state.router * 0.3, 1, 1 + state.router * 0.3);
    material.router.color.copy(cobalt).lerp(color.set(theme.pale), state.router);
  };

  const drift = () => {
    sky.quaternion.copy(camera.quaternion);
    const unit = Math.min(view.width, view.height) * 0.125;
    icons.forEach((icon) => {
      const { mesh, spot, depth, index } = icon;
      mesh.visible = icon.shown > 0.01;
      if (!mesh.visible) return;
      const phase = time * 0.7 + index * 1.9;
      mesh.position.set(
        spot[0] * view.width - now.yaw * depth * 0.9,
        spot[1] * view.height + Math.sin(phase) * 0.07 + now.tilt * depth * 1.4 + now.scroll * depth * 1.15,
        depth * 0.35,
      );
      mesh.rotation.set(
        Math.sin(phase * 0.8) * 0.16 + now.tilt * 1.6 + (icon.glyph === 'database' ? 0.45 : 0),
        icon.turn + Math.cos(phase * 0.6) * 0.28 + now.yaw * 1.4,
        Math.sin(phase * 0.5) * 0.07,
      );
      mesh.scale.setScalar(unit * icon.size * icon.shown);
    });
  };

  const paint = () => {
    const base = { data: theme.cobalt, api: theme.ceramic, interface: theme.glass };
    LAYERS.forEach((id) => {
      material[id].color.set(base[id]).lerp(dimColor, now.dim[id] * 0.72);
    });
    material.post.color.set('#c3cad8').lerp(cobalt, now.delivery);
    material.post.metalness = 0.9 - now.delivery * 0.6;
  };

  const update = (delta) => {
    const ease = (from, to, speed) => (reducedMotion ? to : MathUtils.damp(from, to, speed, delta));
    if (stage && !reducedMotion) {
      // Scrolling opens the stack on the way out of the hero and into the
      // skills section, then closes it at the end of the page.
      const { top, height } = stage.getBoundingClientRect();
      const leaving = MathUtils.clamp(-top / height, 0, 1);
      const entering = MathUtils.smoothstep((window.innerHeight - top) / height, 0.25, 0.95);
      if (mode === 'hero') goal.open = REST.hero + leaving * 0.75;
      if (mode === 'about') goal.open = MathUtils.lerp(0.16, REST.about, entering);
      if (mode === 'contact') goal.open = MathUtils.lerp(0.9, REST.contact, entering);
      // Icons sit at their resting spot at the top of the page and when centred.
      scroll = mode === 'hero' ? leaving : MathUtils.clamp((window.innerHeight / 2 - (top + height / 2)) / height, -1, 1);
    }
    now.open = ease(now.open, goal.open, 3.2);
    now.scroll = ease(now.scroll, scroll, 7);
    now.yaw = ease(now.yaw, pointer.x * 0.24, 4);
    now.tilt = ease(now.tilt, pointer.y * 0.1, 4);
    now.delivery = ease(now.delivery, active === 'delivery' ? 1 : 0, 5);
    LAYERS.forEach((id) => {
      now.lift[id] = ease(now.lift[id], active === id ? 1 : 0, 5);
      now.dim[id] = ease(now.dim[id], active && active !== id ? 1 : 0, 5);
    });
    icons.forEach((icon) => {
      icon.shown = ease(icon.shown, (mode === 'about' ? icon.layer === active : icon.home) ? 1 : 0, 5);
    });
    now.bars = now.bars.map((value, i) => ease(value, journey.state.chart[i], 6));

    const height = layout();
    if (!reducedMotion) {
      journey.step(delta, [
        layers.api.position.y + BALL_Y - (layers.data.position.y + DRUM_TOP + BALL),
        layers.interface.position.y - layers.api.position.y,
      ]);
    }
    const sway = reducedMotion ? 0 : Math.sin(time * 0.35) * 0.14;
    rig.rotation.set(now.tilt, Math.PI / 4 + sway + now.yaw, 0);
    draw(height);
    drift();
    paint();
    renderer.render(scene, camera);
  };

  /* ---------- quality ---------- */
  let level = 0;
  let sampled = 0;
  let spent = 0;
  const resize = () => {
    if (!stage) return;
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, QUALITY[level].pixels));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit the object's silhouette for this mode on both axes.
    const half = mode === 'about' ? { x: 2.6, y: 2.75 } : { x: 2.75, y: 2.5 };
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    distance = Math.max(half.y / tan, half.x / (tan * camera.aspect)) + 1.2;
    camera.position.copy(direction).multiplyScalar(distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    view.height = tan * distance;
    view.width = view.height * camera.aspect;
    if (canvas.dataset.ready) update(0);
  };
  const setLevel = (next) => {
    level = next;
    key.castShadow = QUALITY[level].shadows;
    canvas.dataset.quality = String(level);
    resize();
  };
  /** Steps quality down when a run of frames averages under about 45 fps. */
  const watch = (elapsed) => {
    if (elapsed > 250 || level === QUALITY.length - 1 || canvas.dataset.lock) return;
    sampled += 1;
    // The first frames compile shaders, so they say nothing about speed.
    if (sampled > 20) spent += elapsed;
    if (sampled < 65) return;
    const average = spent / (sampled - 20);
    sampled = 20;
    spent = 0;
    if (average > 22) setLevel(level + 1);
  };

  /* ---------- loop ---------- */
  const tick = (stamp) => {
    frame = requestAnimationFrame(tick);
    const elapsed = stamp - last;
    last = stamp;
    const delta = Math.min(Math.max(elapsed, 0) / 1000, 0.05);
    time += delta;
    update(delta);
    watch(elapsed);
    canvas.dataset.ready = 'true';
  };

  const start = () => {
    if (frame || !stage || document.hidden) return;
    last = performance.now();
    if (reducedMotion) {
      update(0);
      canvas.dataset.ready = 'true';
      return;
    }
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const refresh = () => {
    if (reducedMotion && stage) update(0);
  };

  const observer = new ResizeObserver(resize);

  if (reducedMotion) {
    // Freeze the run mid-flow so the still frame shows every step.
    for (let i = 0; i < 330; i += 1) journey.step(1 / 60, [0.45, 0.88]);
  }

  /* ---------- interaction ---------- */
  if (!reducedMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      (event) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      },
      { passive: true },
    );
  }
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));

  const raycaster = new Raycaster();
  const cursor = new Vector2();
  let onPick = null;
  const pick = (event) => {
    const rect = canvas.getBoundingClientRect();
    cursor.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(cursor, camera);
    return raycaster.intersectObjects(slabs, false)[0]?.object.userData.layer ?? null;
  };
  // In skills a click opens that layer; elsewhere it sends another request.
  canvas.addEventListener('click', (event) => {
    const layer = pick(event);
    if (!layer) return;
    if (mode === 'about') onPick?.(layer);
    else if (!reducedMotion) journey.launch();
  });
  canvas.addEventListener('pointermove', (event) => {
    canvas.style.cursor = pick(event) && (mode === 'about' || !reducedMotion) ? 'pointer' : '';
  });

  return {
    attach(element, nextMode) {
      if (stage === element) return start();
      if (stage) observer.unobserve(stage);
      stage = element;
      mode = nextMode;
      goal.open = REST[mode];
      if (canvas.dataset.ready) now.open = { hero: REST.hero, about: 0.16, contact: 0.9 }[mode];
      if (mode !== 'about') active = null;
      element.appendChild(canvas);
      observer.observe(element);
      resize();
      start();
    },
    detach(element) {
      if (stage === element) stop();
    },
    setActive(layer) {
      active = mode === 'about' ? layer : null;
      refresh();
    },
    setTheme(name) {
      theme = THEMES[name] ?? THEMES.light;
      cobalt.set(theme.cobalt);
      ceramic.set(theme.ceramic);
      dimColor.set(theme.dim);
      scene.environmentIntensity = theme.env;
      key.intensity = theme.key;
      ground.material.color.set(theme.ground);
      ground.material.opacity = theme.shadow;
      material.ceramic.color.copy(ceramic);
      material.accent.color.copy(cobalt);
      ['rail', 'strong', 'pale', 'ink'].forEach((token) => material[token].color.set(theme[token]));
      refresh();
    },
    setOnPick(handler) {
      onPick = handler;
    },
    /** Draw calls and triangles in the last frame, for profiling. */
    stats: () => ({ ...renderer.info.render, level }),
  };
};
