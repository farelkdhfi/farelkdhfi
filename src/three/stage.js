/**
 * Loads the 3D stack on demand and hands it to whichever stage is visible.
 * If WebGL or the download fails, stages fall back to a still image.
 */
const stages = new Map();
let stack = null;
let loading = null;
let theme = 'light';
let active = null;
let onPick = null;

const fail = () => {
  document.documentElement.dataset.stack = 'still';
};

const load = () => {
  loading ??= import('./stack')
    .then(({ createStack }) => {
      stack = createStack({
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      stack.setTheme(theme);
      stack.setOnPick((layer) => onPick?.(layer));
    })
    .catch(fail);
  return loading;
};

const show = async (element) => {
  await load();
  const entry = stages.get(element);
  if (!stack || !entry?.visible) return;
  stack.attach(element, entry.mode);
  stack.setActive(active);
};

const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver(
        (records) => {
          records.forEach(({ target, isIntersecting }) => {
            const entry = stages.get(target);
            if (!entry) return;
            entry.visible = isIntersecting;
            if (isIntersecting) show(target);
            else stack?.detach(target);
          });
        },
        { rootMargin: '80px' },
      );

export const registerStage = (element, mode) => {
  if (!observer) {
    fail();
    return () => {};
  }
  stages.set(element, { mode, visible: false });
  observer.observe(element);
  return () => {
    observer.unobserve(element);
    stages.delete(element);
    stack?.detach(element);
  };
};

export const setStageTheme = (name) => {
  theme = name;
  stack?.setTheme(name);
};

export const setStageLayer = (layer) => {
  active = layer;
  stack?.setActive(layer);
};

export const setStagePick = (handler) => {
  onPick = handler;
};
