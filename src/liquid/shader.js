/**
 * Liquid chrome, drawn by one fragment shader on one triangle.
 *
 * The body is a set of drops blended with an exponential smooth minimum, so
 * they fuse and part like mercury and the surface stays smooth enough to
 * reflect cleanly. Its normal falls out of the same sum, which avoids the
 * usual four extra samples. The light is a small black studio with softboxes.
 */
export const DROPS = 8;

export const vertex = `#version 300 es
void main() {
  gl_Position = vec4(vec2((gl_VertexID << 1) & 2, gl_VertexID & 2) * 2.0 - 1.0, 0.0, 1.0);
}`;

export const fragment = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uHalf;
uniform float uTime;
uniform float uBlend;
uniform float uRipple;
uniform bool uWhite;
uniform vec4 uDrops[${DROPS}];
out vec4 outColor;

const float EYE = 11.0;

float map(vec3 p) {
  float sum = 0.0;
  for (int i = 0; i < ${DROPS}; i++) sum += exp(-uBlend * (length(p - uDrops[i].xyz) - uDrops[i].w));
  return -log(max(sum, 1e-30)) / uBlend;
}

vec3 normalAt(vec3 p) {
  vec3 n = vec3(0.0);
  for (int i = 0; i < ${DROPS}; i++) {
    vec3 d = p - uDrops[i].xyz;
    float l = length(d);
    n += d / l * exp(-uBlend * (l - uDrops[i].w));
  }
  n = normalize(n);
  // Slow swell across the surface; felt in the reflections, not the outline.
  vec3 q = p * 1.55 + vec3(0.0, uTime * 0.22, uTime * 0.13);
  vec3 swell = vec3(
    cos(q.x * 1.3 + sin(q.y * 1.7) * 1.4),
    cos(q.y * 1.5 + sin(q.z * 1.4 + q.x) * 1.5),
    cos(q.z * 1.2 + sin(q.x * 1.6) * 1.3)
  );
  vec3 ring = vec3(sin(length(p.xy) * 9.0 - uTime * 9.0)) * uRipple * 0.16;
  return normalize(n + (swell * 0.13 + ring) * (1.0 - 0.4 * abs(n.z)));
}

float panel(vec2 p, vec2 size, float soft) {
  vec2 d = abs(p) - size;
  return 1.0 - smoothstep(0.0, soft, length(max(d, 0.0)));
}

float studio(vec3 r) {
  // Broad fills would turn the black liquid grey, so it gets less of them.
  float fill = uWhite ? 1.0 : 0.3;
  float light = fill * (0.004 + 0.022 * smoothstep(-0.4, 1.0, r.y));
  if (r.y > 0.02) {
    vec2 p = r.xz / r.y;
    float fall = 0.35 + 0.65 * smoothstep(-1.9, 1.7, p.x);
    light += 1.7 * fall * panel(p - vec2(0.2, 0.0), vec2(1.5, 0.3), 0.42);
    light += 0.8 * fall * panel(p - vec2(0.2, 1.05), vec2(1.9, 0.05), 0.12);
  }
  if (r.x < -0.02) {
    vec2 p = r.yz / -r.x;
    light += 1.25 * panel(p - vec2(0.1, 0.05), vec2(1.2, 0.1), 0.16) * smoothstep(-1.7, 0.9, p.x);
    light += 0.4 * panel(p - vec2(0.0, 0.62), vec2(1.5, 0.02), 0.07);
  }
  if (r.x > 0.02) {
    vec2 p = r.yz / r.x;
    light += fill * 0.42 * panel(p - vec2(-0.1, -0.25), vec2(0.9, 0.3), 0.8) * smoothstep(1.6, -1.2, p.x);
    light += 0.7 * panel(p - vec2(0.0, 0.5), vec2(1.3, 0.025), 0.08);
  }
  if (r.y < -0.02) light += fill * 0.2 * panel(r.xz / -r.y - vec2(-0.5, 0.1), vec2(0.8, 0.12), 0.8);
  // Backlight that only grazing angles pick up, so edges lift off the black.
  float behind = smoothstep(0.45, 1.0, -r.z);
  if (!uWhite) return light + behind * 0.02 * smoothstep(-0.2, 0.9, r.y);

  // White liquid: the same softboxes in a bright room, with dark flags hung
  // around the horizon to give the surface something to draw with.
  float room = 0.95 + 0.42 * r.y + 0.12 * r.x;
  float flag = exp(-pow((r.y + 0.16 + 0.12 * r.x) / 0.15, 2.0));
  float under = exp(-pow((r.y + 0.72) / 0.2, 2.0));
  room -= 0.68 * flag * smoothstep(-0.95, 0.1, r.z) + 0.22 * under;
  return max(room, 0.05) + light * 0.9 - behind * 0.16 * (1.0 - r.y);
}

float shade(vec3 p, vec3 ray) {
  vec3 n = normalAt(p);
  vec3 r = reflect(ray, n);
  float light = studio(r);
  // Soft shade where the reflected ray runs into the liquid itself: compare
  // the open space ahead with what a flat surface would leave.
  float open = (map(p + r * 0.5) + 0.06) / (0.5 * max(dot(n, r), 0.0) + 0.06);
  light *= mix(0.3, 1.0, smoothstep(0.0, 0.9, open));
  float fresnel = pow(1.0 - max(dot(n, -ray), 0.0), 4.0);
  return light * mix(0.8, 1.08, fresnel);
}

void main() {
  vec2 uv = (gl_FragCoord.xy * 2.0 - uResolution) / uResolution.y * uHalf;
  vec3 eye = vec3(0.0, 0.0, EYE);
  vec3 ray = normalize(vec3(uv, 0.0) - eye);

  // Most of the frame is empty: skip pixels whose ray passes no drop.
  float near = 1e3;
  for (int i = 0; i < ${DROPS}; i++) {
    vec3 c = uDrops[i].xyz - eye;
    near = min(near, length(c - ray * dot(c, ray)) - uDrops[i].w);
  }
  float grey = 0.0;
  float cover = 0.0;
  if (near < 0.55) {
    float pixel = 2.0 * uHalf / uResolution.y;
    float t = EYE - 3.2;
    float best = 1e3;
    float bestT = t;
    bool hit = false;
    for (int i = 0; i < 44; i++) {
      float d = map(eye + ray * t);
      if (d < best) { best = d; bestT = t; }
      if (d < 0.0015) { hit = true; break; }
      t += d * 0.96;
      if (t > EYE + 3.4) break;
    }
    // A near miss inside one pixel is a soft edge.
    cover = hit ? 1.0 : 1.0 - smoothstep(0.0, pixel * 1.4, best);
    if (cover > 0.0) grey = shade(eye + ray * bestT, ray);
  }

  grey = 1.0 - exp(-grey * 1.55);
  grey = pow(grey, 1.0 / 2.2);
  // A touch of noise keeps the dark gradients from banding.
  float noise = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  grey = clamp(grey + noise / 160.0, 0.0, 1.0);
  outColor = vec4(vec3(grey * cover), cover);
}`;
