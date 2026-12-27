/**
 * "The Stack": the portfolio's single 3D object.
 *
 * Three plates (interface, API, data) held together by four posts (testing
 * and delivery). One renderer and one canvas are shared by every section; the
 * canvas element is moved into whichever stage is on screen.
 */
import {
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  NeutralToneMapping,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const SIZE = 3.4;
const THICKNESS = 0.3;
const POST_OFFSET = 1.36;

/** Bottom to top, matching the layer ids used by the About section. */
const LAYERS = ['data', 'api', 'interface'];

/** How far apart the plates sit once each section has settled. */
const REST = { hero: 0.46, about: 1, contact: 0.04 };

const THEMES = {
  light: { cobalt: '#1f3fd6', ceramic: '#f3f4f7', glass: '#b3c4ff', dim: '#ced3de', env: 0.6, key: 1.9, shadow: 0.34 },
  dark: { cobalt: '#2f52f2', ceramic: '#e3e7f1', glass: '#b9c7ff', dim: '#4a5470', env: 0.4, key: 1.7, shadow: 0.6 },
};

/** Rounded plate lying flat, with its underside at y = 0. */
const plate = (width, depth, height, radius, bevel) => {
  const x = width / 2;
  const y = depth / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5);

  const geometry = new ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 5,
    curveSegments: 18,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
};

const shadowTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(128, 128, 20, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(8,12,32,1)');
  gradient.addColorStop(0.45, 'rgba(8,12,32,0.5)');
  gradient.addColorStop(1, 'rgba(8,12,32,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);
  return new CanvasTexture(canvas);
};

export const createStack = ({ reducedMotion }) => {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.transmissionResolutionScale = 0.6;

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
  key.shadow.radius = 6;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 16 });
  scene.add(key);

  const camera = new PerspectiveCamera(24, 1, 0.1, 60);
  const direction = new Vector3(0, 0.62, 1).normalize();

  /* ---------- materials ---------- */
  const material = {
    data: new MeshPhysicalMaterial({ roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    api: new MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
    interface: new MeshPhysicalMaterial({
      roughness: 0.32,
      transmission: 0.92,
      thickness: 0.35,
      ior: 1.3,
      clearcoat: 0.15,
      clearcoatRoughness: 0.3,
      specularIntensity: 0.35,
      envMapIntensity: 0.5,
    }),
    ceramic: new MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.3 }),
    accent: new MeshPhysicalMaterial({ roughness: 0.3, clearcoat: 0.6 }),
    post: new MeshStandardMaterial({ roughness: 0.28, metalness: 0.9 }),
    collar: new MeshPhysicalMaterial({ roughness: 0.25, clearcoat: 0.8 }),
  };

  const rig = new Group();
  scene.add(rig);

  const solid = (geometry, meshMaterial, parent, x = 0, y = 0, z = 0) => {
    const mesh = new Mesh(geometry, meshMaterial);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const layers = Object.fromEntries(
    LAYERS.map((id) => {
      const group = new Group();
      rig.add(group);
      const slab = solid(plate(SIZE, SIZE, THICKNESS, 0.52, 0.045), material[id], group);
      slab.userData.layer = id;
      return [id, group];
    }),
  );
  // Glass should tint what is below it, not black it out.
  layers.interface.children[0].castShadow = false;

  /* Interface: a small page layout in relief. */
  const relief = (w, d, x, z, meshMaterial, height = 0.075) =>
    solid(plate(w, d, height, Math.min(w, d, 0.36) * 0.32, 0.018), meshMaterial, layers.interface, x, THICKNESS, z);
  relief(2.1, 0.2, 0, -1.2, material.ceramic);
  relief(1.5, 1.24, -0.42, -0.28, material.ceramic);
  relief(0.72, 0.54, 0.86, -0.63, material.ceramic);
  relief(0.72, 0.54, 0.86, 0.07, material.ceramic);
  relief(1.0, 0.3, -0.67, 0.86, material.accent, 0.11);
  relief(1.24, 0.12, 0.6, 0.86, material.ceramic);

  /* API: one entry point routed to several services. */
  const node = new CylinderGeometry(0.17, 0.17, 0.12, 40);
  const top = THICKNESS + 0.03;
  solid(new CylinderGeometry(0.27, 0.27, 0.13, 48), material.accent, layers.api, -1.02, top, 0);
  [-0.96, 0, 0.96].forEach((z) => {
    solid(node, material.accent, layers.api, 1.02, top, z);
    const curve = new CatmullRomCurve3(
      [
        new Vector3(-1.02, top, 0),
        new Vector3(-0.45, top, z * 0.12),
        new Vector3(0.05, top, z * 0.72),
        new Vector3(0.45, top, z),
        new Vector3(1.02, top, z),
      ],
      false,
      'catmullrom',
      0.4,
    );
    solid(new TubeGeometry(curve, 48, 0.042, 12), material.post, layers.api);
  });

  /* Data: rows of storage drums. */
  const drum = new CylinderGeometry(0.32, 0.32, 0.12, 48);
  const cap = new SphereGeometry(0.05, 20, 12);
  [-0.86, 0, 0.86].forEach((x) =>
    [-0.86, 0, 0.86].forEach((z) => {
      solid(drum, material.ceramic, layers.data, x, THICKNESS + 0.03, z);
      solid(cap, material.accent, layers.data, x, THICKNESS + 0.08, z);
    }),
  );

  /* Posts, with collars that travel between layers when the stack is open. */
  const posts = [];
  const collars = [];
  const postGeometry = new CylinderGeometry(0.055, 0.055, 1, 24);
  const collarGeometry = new TorusGeometry(0.1, 0.042, 14, 36).rotateX(Math.PI / 2);
  [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ].forEach(([x, z]) => {
    posts.push(solid(postGeometry, material.post, rig, x * POST_OFFSET, 0, z * POST_OFFSET));
    collars.push(solid(collarGeometry, material.collar, rig, x * POST_OFFSET, 0, z * POST_OFFSET));
  });

  const ground = new Mesh(
    new PlaneGeometry(5.6, 5.6).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false }),
  );
  rig.add(ground);

  /* ---------- state ---------- */
  const now = { open: 1.1, yaw: 0, tilt: 0, delivery: 0, lift: { data: 0, api: 0, interface: 0 }, dim: { data: 0, api: 0, interface: 0 } };
  const goal = { open: 0.12, yaw: 0, tilt: 0 };
  let stage = null;
  let mode = 'hero';
  let active = null;
  let theme = THEMES.light;
  let frame = 0;
  let last = 0;
  let time = 0;
  let distance = 12;
  const pointer = { x: 0, y: 0 };
  const scratch = new Color();
  const dimColor = new Color();

  const layout = () => {
    const gap = 0.16 + now.open * 0.62;
    let y = 0;
    LAYERS.forEach((id, index) => {
      if (index > 0) y += THICKNESS + gap + (now.lift[id] + now.lift[LAYERS[index - 1]]) * 0.3;
      layers[id].position.y = y;
    });
    const height = y + THICKNESS;
    const span = height + 0.26;
    posts.forEach((post) => {
      post.scale.set(1 + now.delivery * 0.5, span, 1 + now.delivery * 0.5);
      post.position.y = height / 2;
    });
    // Collars rest just above the top plate and only move once there is room.
    const travel = MathUtils.clamp((now.open - 0.5) * 2, 0, 1);
    const low = layers.data.position.y + THICKNESS + 0.1;
    const high = layers.interface.position.y - 0.1;
    collars.forEach((collar, index) => {
      const phase = reducedMotion ? 0.5 : 0.5 - 0.5 * Math.cos(time * 0.55 + index * 1.7);
      collar.position.y = MathUtils.lerp(height + 0.04, MathUtils.lerp(low, high, phase), travel);
      collar.scale.setScalar(1 + now.delivery * 0.35);
    });
    ground.position.y = -0.34;
    rig.position.y = -height / 2;
  };

  const paint = () => {
    dimColor.set(theme.dim);
    const base = { data: theme.cobalt, api: theme.ceramic, interface: theme.glass };
    LAYERS.forEach((id) => {
      material[id].color.copy(scratch.set(base[id])).lerp(dimColor, now.dim[id] * 0.72);
    });
    material.post.color.set('#c3cad8').lerp(scratch.set(theme.cobalt), now.delivery);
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
      if (mode === 'hero') goal.open = REST.hero + leaving * 0.9;
      if (mode === 'about') goal.open = MathUtils.lerp(0.1, REST.about, entering);
      if (mode === 'contact') goal.open = MathUtils.lerp(0.9, REST.contact, entering);
    }
    now.open = ease(now.open, goal.open, 3.2);
    now.yaw = ease(now.yaw, pointer.x * 0.22, 4);
    now.tilt = ease(now.tilt, pointer.y * 0.09, 4);
    now.delivery = ease(now.delivery, active === 'delivery' ? 1 : 0, 5);
    LAYERS.forEach((id) => {
      now.lift[id] = ease(now.lift[id], active === id ? 1 : 0, 5);
      now.dim[id] = ease(now.dim[id], active && active !== id ? 1 : 0, 5);
    });
    const sway = reducedMotion ? 0 : Math.sin(time * 0.32) * 0.16;
    rig.rotation.set(now.tilt, Math.PI / 4 + sway + now.yaw, 0);
    layout();
    paint();
    camera.position.copy(direction).multiplyScalar(distance);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };

  const tick = (stamp) => {
    const delta = Math.min((stamp - last) / 1000, 0.05);
    last = stamp;
    time += delta;
    update(delta);
    canvas.dataset.ready = 'true';
    frame = requestAnimationFrame(tick);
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

  const resize = () => {
    if (!stage) return;
    const { clientWidth: width, clientHeight: height } = stage;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 640 ? 1.5 : 1.75));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Fit the object's silhouette for this mode on both axes.
    const half = mode === 'about' ? { x: 2.5, y: 2.65 } : { x: 2.65, y: 2.3 };
    const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
    distance = Math.max(half.y / tan, half.x / (tan * camera.aspect)) + 1.2;
    camera.updateProjectionMatrix();
    if (canvas.dataset.ready) update(0);
  };

  const observer = new ResizeObserver(resize);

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
    if (mode !== 'about') return null;
    const rect = canvas.getBoundingClientRect();
    cursor.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(cursor, camera);
    const hit = raycaster.intersectObjects(LAYERS.map((id) => layers[id].children[0]), false)[0];
    return hit?.object.userData.layer ?? null;
  };
  canvas.addEventListener('click', (event) => {
    const layer = pick(event);
    if (layer) onPick?.(layer);
  });
  canvas.addEventListener('pointermove', (event) => {
    canvas.style.cursor = pick(event) ? 'pointer' : '';
  });

  return {
    attach(element, nextMode) {
      if (stage === element) return start();
      if (stage) observer.unobserve(stage);
      stage = element;
      mode = nextMode;
      goal.open = REST[mode];
      if (canvas.dataset.ready) now.open = { hero: REST.hero, about: 0.1, contact: 0.9 }[mode];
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
      scene.environmentIntensity = theme.env;
      key.intensity = theme.key;
      ground.material.opacity = theme.shadow;
      material.ceramic.color.set(theme.ceramic);
      material.accent.color.set(theme.cobalt);
      material.collar.color.set(theme.cobalt);
      refresh();
    },
    setOnPick(handler) {
      onPick = handler;
    },
  };
};
