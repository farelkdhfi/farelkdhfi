/**
 * Loads the liquid on demand and hands its one canvas to whichever stage is
 * on screen. Without WebGL 2, stages show a still image instead.
 */
const stages = new Map();
let liquid = null;
let loading = null;
let active = null;

const fail = () => {
  document.documentElement.dataset.liquid = 'still';
};

const load = () => {
  loading ??= import('./liquid')
    .then(({ createLiquid }) => {
      liquid = createLiquid({
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      liquid.canvas.addEventListener('webglcontextlost', () => {
        liquid.canvas.remove();
        liquid = null;
        fail();
      });
    })
    .catch(fail);
  return loading;
};

const show = async (element) => {
  await load();
  const entry = stages.get(element);
  if (!liquid || !entry?.visible) return;
  liquid.attach(element, entry.mode);
  liquid.setActive(active);
};

const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver((records) => {
        records.forEach(({ target, isIntersecting }) => {
          const entry = stages.get(target);
          if (!entry) return;
          entry.visible = isIntersecting;
          if (isIntersecting) show(target);
          else liquid?.detach(target);
        });
      });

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
    liquid?.detach(element);
  };
};

export const setStageLayer = (layer) => {
  active = layer;
  liquid?.setActive(layer);
};
