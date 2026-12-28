/**
 * Moves the project cards: a wheel that turns, and one card at a time that
 * leaves it, flips over and lands on the detail slot. Every movement is a
 * spring towards a target, so a click halfway through simply changes course.
 * Nothing runs while the wheel is at rest.
 */
const TILT = 11; // degrees; each card leans over the next, like a pinwheel
const HOLE = 0.17; // empty middle, as a share of the radius
const REACH = 1.05; // card corners stick out a little past the radius
const RELEASE = 40; // degrees left to turn when the chosen card lets go
const SCROLL_TURN = 0.05; // degrees per scrolled pixel

const spring = (value, stiffness, damping, rest) => ({ value, target: value, speed: 0, stiffness, damping, rest });

const step = (s, dt) => {
  s.speed += (s.stiffness * (s.target - s.value) - s.damping * s.speed) * dt;
  s.value += s.speed * dt;
};

const settle = (s) => {
  if (Math.abs(s.target - s.value) > s.rest || Math.abs(s.speed) > s.rest * 10) return false;
  s.value = s.target;
  s.speed = 0;
  return true;
};

const mix = (a, b, amount) => a + (b - a) * amount;
const ramp = (from, to, value) => {
  const x = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
};
/** The same direction, between -180 and 180. */
const wrap = (degrees) => ((((degrees + 180) % 360) + 360) % 360) - 180;

export const createWheel = ({ stage, room, slot, cards, onArrive }) => {
  const gap = 360 / cards.length;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  const angle = spring(-90, 70, 14.5, 0.02);
  const open = spring(0, 60, 15.5, 0.0005);
  const spread = spring(0, 42, 11.5, 0.0005);
  const outs = cards.map(() => spring(0, 58, 15, 0.0005));
  const lifts = cards.map(() => spring(0, 220, 27, 0.0005));
  const springs = [angle, open, spread, ...outs, ...lifts];

  let chosen = null;
  let arrived = false;
  let layout = null;
  let frame = 0;
  let last = 0;

  const measure = () => {
    const base = stage.getBoundingClientRect();
    const roomBox = room.getBoundingClientRect();
    const slotBox = slot.getBoundingClientRect();
    const top = roomBox.top - base.top;
    const left = slotBox.left - base.left;
    const reach = Math.min(base.width, roomBox.height) / 2;
    // The detail sits beside the wheel on wide screens and below it otherwise.
    const beside = slotBox.top < roomBox.bottom - 1;
    const openReach = beside ? Math.min(reach, (left - 32) / 2) : reach;
    layout = {
      width: slot.offsetWidth,
      height: slot.offsetHeight,
      exit: beside ? 0 : 90,
      y: top + roomBox.height / 2,
      closed: { x: base.width / 2, radius: reach / REACH },
      open: { x: beside ? openReach : base.width / 2, radius: openReach / REACH },
      slot: { x: left + slot.offsetWidth / 2, y: slotBox.top - base.top + slot.offsetHeight / 2 },
    };
    stage.style.setProperty('--card-w', `${layout.width}px`);
    stage.style.setProperty('--card-h', `${layout.height}px`);
  };

  const draw = () => {
    const { width, height, slot: goal } = layout;
    const x = mix(layout.closed.x, layout.open.x, open.value);
    const radius = mix(layout.closed.radius, layout.open.radius, open.value);
    const length = radius * (1 - HOLE);
    const size = length / width;

    cards.forEach((card, index) => {
      const out = outs[index].value;
      const lift = lifts[index].value * (1 - ramp(0, 0.3, out));
      const slide = ramp(0, 0.45, out);
      const travel = ramp(0.15, 1, out);
      const flip = ramp(0.3, 0.95, out);
      const turn = wrap(angle.value + index * gap * spread.value);
      const radians = (turn * Math.PI) / 180;
      const distance = radius * HOLE + length / 2 + slide * length * 0.8 + lift * radius * 0.07;

      const cardX = mix(x + Math.cos(radians) * distance, goal.x, travel);
      const cardY = mix(layout.y + Math.sin(radians) * distance, goal.y, travel);
      // Raised in flight; fanned apart slightly while the deck is still closed.
      const cardZ = Math.sin(Math.PI * Math.min(1, Math.max(0, out))) * 90 + lift * radius * 0.05 + (1 - spread.value) * index * 0.6;

      card.style.transform = [
        `translate3d(${(cardX - width / 2).toFixed(2)}px, ${(cardY - height / 2).toFixed(2)}px, ${cardZ.toFixed(2)}px)`,
        `rotateZ(${mix(turn, 0, travel).toFixed(3)}deg)`,
        `rotateY(${(flip * 180).toFixed(2)}deg)`,
        `rotateX(${(TILT * (1 - slide)).toFixed(3)}deg)`,
        `scale(${mix(size, 1, travel).toFixed(4)})`,
      ].join(' ');
      card.toggleAttribute('data-out', out > 0.02);
    });
  };

  const release = () => {
    if (chosen === null) return;
    if (Math.abs(angle.target - angle.value) < RELEASE) outs[chosen].target = 1;
    if (!arrived && outs[chosen].value > 0.55) {
      arrived = true;
      onArrive(chosen);
    }
  };

  const tick = (now) => {
    let left = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (; left > 0; left -= 1 / 240) springs.forEach((s) => step(s, Math.min(left, 1 / 240)));
    release();
    const resting = springs.map(settle).every(Boolean);
    draw();
    frame = resting ? 0 : requestAnimationFrame(tick);
  };

  const run = () => {
    if (still.matches) {
      // No journey: jump straight to where everything ends up.
      if (chosen !== null) outs[chosen].target = 1;
      springs.forEach((s) => {
        s.value = s.target;
        s.speed = 0;
      });
      release();
      draw();
    } else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const aim = () => {
    angle.target = angle.value + wrap(layout.exit - chosen * gap - angle.value);
  };

  const resizer = new ResizeObserver(() => {
    const exit = layout.exit;
    measure();
    if (chosen !== null && exit !== layout.exit) {
      aim();
      run();
    }
    draw();
  });

  const entrance = new IntersectionObserver(
    ([record]) => {
      if (!record.isIntersecting) return;
      entrance.disconnect();
      spread.target = 1;
      angle.target += 60;
      run();
    },
    { threshold: 0.35 },
  );

  let scrolled = window.scrollY;
  const onScroll = () => {
    const moved = window.scrollY - scrolled;
    scrolled = window.scrollY;
    if (chosen !== null || still.matches || spread.target === 0) return;
    const box = room.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    angle.target += moved * SCROLL_TURN;
    run();
  };

  measure();
  draw();
  stage.dataset.ready = '';
  resizer.observe(stage);
  entrance.observe(room);
  window.addEventListener('scroll', onScroll, { passive: true });

  return {
    choose(index) {
      if (chosen !== null) outs[chosen].target = 0;
      chosen = index;
      arrived = false;
      open.target = index === null ? 0 : 1;
      if (index !== null) {
        measure();
        lifts.forEach((lift) => (lift.target = 0));
        spread.target = 1;
        aim();
      }
      run();
    },
    lift(index, up) {
      lifts[index].target = up && index !== chosen ? 1 : 0;
      run();
    },
    destroy() {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      entrance.disconnect();
      window.removeEventListener('scroll', onScroll);
      delete stage.dataset.ready;
    },
  };
};
