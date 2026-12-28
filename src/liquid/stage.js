/**
 * Gives each stage its own liquid, created the first time the stage scrolls
 * into view and paused whenever it leaves. Without WebGL 2, stages show a
 * still image instead.
 */
const stages = new Map();
let active = null;

const fail = () => {
  document.documentElement.dataset.liquid = 'still';
};

const load = (element, entry) => {
  entry.loading ??= import('./liquid')
    .then(({ createLiquid }) => {
      entry.liquid = createLiquid({
        stage: element,
        mode: entry.mode,
        tone: element.closest('[data-tone]').dataset.tone,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      });
      entry.liquid.canvas.addEventListener('webglcontextlost', () => {
        entry.liquid.hide();
        entry.liquid.canvas.remove();
        fail();
      });
      if (entry.mode === 'about') entry.liquid.setActive(active);
    })
    .catch(fail);
  return entry.loading;
};

const observer =
  typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver((records) => {
        records.forEach(async ({ target, isIntersecting }) => {
          const entry = stages.get(target);
          if (!entry) return;
          entry.visible = isIntersecting;
          if (isIntersecting) await load(target, entry);
          if (entry.visible) entry.liquid?.show();
          else entry.liquid?.hide();
        });
      });

export const registerStage = (element, mode) => {
  if (!observer) {
    fail();
    return () => {};
  }
  // Remounts in development reuse the liquid that is already there.
  const entry = stages.get(element) ?? { mode, visible: false };
  stages.set(element, entry);
  observer.observe(element);
  return () => {
    observer.unobserve(element);
    entry.visible = false;
    entry.liquid?.hide();
  };
};

export const setStageLayer = (layer) => {
  active = layer;
  stages.forEach((entry) => {
    if (entry.mode === 'about') entry.liquid?.setActive(layer);
  });
};
