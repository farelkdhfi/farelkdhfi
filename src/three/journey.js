/**
 * The story the stack tells: one request, end to end.
 *
 * press the button > roll across the interface > drop into the API > get
 * routed > drop into storage > the response climbs a post > the chart updates
 *
 * Pure state, no rendering, so stack.js decides how each part is drawn.
 */
import { CubicBezierCurve3, LineCurve3, Vector3 } from 'three';
import { track } from './shapes';

export const BALL = 0.12;
const GRAVITY = 7.5;
const INTERVAL = 1.9;
const MAX_BALLS = 6;

const at = (x, z) => new Vector3(x, 0, z);

/** Where the request leaves each plate. */
export const BUTTON = { x: -0.98, z: 0.9 };
export const INLET = { x: 1.06, z: 0.9 };
export const ROUTER = { x: 0.36, z: -0.05 };
export const OUTLETS = [
  { x: -1.02, z: 0.86, post: 3 },
  { x: -1.02, z: 0, post: 3 },
  { x: -1.02, z: -0.86, post: 0 },
];

export const interfaceTrack = track([new LineCurve3(at(-0.62, BUTTON.z), at(INLET.x, INLET.z))]);
export const apiTracks = OUTLETS.map((outlet) =>
  track([
    new CubicBezierCurve3(at(INLET.x, INLET.z), at(INLET.x, 0.35), at(0.95, ROUTER.z), at(ROUTER.x, ROUTER.z)),
    new CubicBezierCurve3(at(ROUTER.x, ROUTER.z), at(-0.3, ROUTER.z), at(-0.42, outlet.z), at(outlet.x, outlet.z)),
  ]),
);

const CHARTS = [
  [0.5, 0.85, 0.35, 0.65],
  [0.9, 0.4, 0.7, 0.55],
  [0.35, 0.6, 0.95, 0.75],
  [0.7, 0.3, 0.5, 1],
];

export const createJourney = () => {
  const balls = [];
  const responses = [];
  const state = { balls, responses, press: 0, router: 0, stored: [0, 0, 0], arrival: [0, 0, 0, 0], chart: CHARTS[0] };
  let wait = 0.6;
  let sent = 0;
  let replies = 0;

  const launch = () => {
    if (balls.length >= MAX_BALLS) return;
    state.press = 1;
    balls.push({
      phase: 'interface',
      route: [0, 2, 1][sent % 3],
      distance: 0,
      speed: 0.35,
      fall: 0,
      velocity: 0,
      hop: 0,
      scale: 0,
      sink: 0,
      x: 0,
      z: 0,
    });
    sent += 1;
  };

  const point = new Vector3();
  const roll = (ball, path, delta) => {
    ball.distance += ball.speed * delta;
    path.at(ball.distance, point);
    ball.x = point.x;
    ball.z = point.z;
    if (ball.hop > 0 || ball.velocity > 0) {
      ball.velocity -= GRAVITY * delta;
      ball.hop = Math.max(0, ball.hop + ball.velocity * delta);
      if (ball.hop === 0) ball.velocity = 0;
    }
    return ball.distance >= path.length;
  };

  const drop = (ball, height, delta) => {
    ball.velocity += GRAVITY * delta;
    ball.fall += ball.velocity * delta;
    if (ball.fall < height) return false;
    ball.fall = 0;
    return true;
  };

  /** `gaps` holds the current distance between plates, bottom gap first. */
  const step = (delta, gaps) => {
    wait -= delta;
    if (wait <= 0) {
      launch();
      wait = INTERVAL;
    }

    const fade = Math.exp(-3.2 * delta);
    state.press *= Math.exp(-7 * delta);
    state.router *= fade;
    state.stored = state.stored.map((value) => value * fade);
    state.arrival = state.arrival.map((value) => value * fade);

    for (let i = balls.length - 1; i >= 0; i -= 1) {
      const ball = balls[i];
      ball.scale = Math.min(1, ball.scale + delta * 5);
      if (ball.phase === 'interface') {
        ball.speed = Math.min(1.35, ball.speed + delta * 0.9);
        if (roll(ball, interfaceTrack, delta)) Object.assign(ball, { phase: 'toApi', velocity: 0, hop: 0 });
      } else if (ball.phase === 'toApi') {
        if (drop(ball, gaps[1], delta)) Object.assign(ball, { phase: 'api', distance: 0, speed: 0.9, velocity: 0.85 });
      } else if (ball.phase === 'api') {
        const before = ball.distance;
        const path = apiTracks[ball.route];
        ball.speed = Math.min(1.5, ball.speed + delta * 0.5);
        if (before < path.length * 0.42 && before + ball.speed * delta >= path.length * 0.42) state.router = 1;
        if (roll(ball, path, delta)) Object.assign(ball, { phase: 'toData', velocity: 0, hop: 0 });
      } else if (ball.phase === 'toData') {
        if (drop(ball, gaps[0], delta)) {
          ball.phase = 'stored';
          state.stored[ball.route] = 1;
          responses.push({ post: OUTLETS[ball.route].post, progress: -0.25 });
        }
      } else {
        ball.sink += delta * 4;
        if (ball.sink >= 1) balls.splice(i, 1);
      }
    }

    for (let i = responses.length - 1; i >= 0; i -= 1) {
      const response = responses[i];
      response.progress += delta * 0.85;
      if (response.progress >= 1) {
        state.arrival[response.post] = 1;
        replies += 1;
        state.chart = CHARTS[replies % CHARTS.length];
        responses.splice(i, 1);
      }
    }
  };

  return { state, step, launch };
};
