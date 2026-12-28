/** Geometry helpers for the stack. Everything is merged to keep draw calls low. */
import {
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  ExtrudeGeometry,
  Path,
  Quaternion,
  Shape,
  SphereGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector2,
  Vector3,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const UP = new Vector3(0, 1, 0);

export const merge = (geometries) =>
  mergeGeometries(
    geometries.map((geometry) => {
      const flat = geometry.index ? geometry.toNonIndexed() : geometry;
      flat.deleteAttribute('uv');
      return flat;
    }),
  );

/** Rounded plate lying flat, underside at y = 0, with optional round holes. */
export const plate = (width, depth, height, radius, bevel, holes = []) => {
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
  holes.forEach((hole) => {
    shape.holes.push(new Path().absarc(hole.x, -hole.z, hole.r, 0, Math.PI * 2, true));
  });

  return new ExtrudeGeometry(shape, {
    depth: height - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 4,
    curveSegments: 16,
  })
    .rotateX(-Math.PI / 2)
    .translate(0, bevel, 0);
};

/** Samples a list of curves into points with running distance, for rolling. */
export const track = (curves) => {
  const points = curves.flatMap((curve, index) => curve.getSpacedPoints(28).slice(index ? 1 : 0));
  const distances = [0];
  for (let i = 1; i < points.length; i += 1) distances.push(distances[i - 1] + points[i].distanceTo(points[i - 1]));
  const length = distances.at(-1);
  return {
    points,
    length,
    at(distance, target) {
      const d = Math.min(Math.max(distance, 0), length);
      let i = 1;
      while (i < distances.length - 1 && distances[i] < d) i += 1;
      const span = distances[i] - distances[i - 1] || 1;
      return target.lerpVectors(points[i - 1], points[i], (d - distances[i - 1]) / span);
    },
  };
};

/** Two thin parallel rails that a ball can sit between, ending `trim` early. */
export const rails = (path, y, trim, gauge = 0.078, radius = 0.024) => {
  const points = Array.from({ length: 40 }, (_, i) => path.at((i / 39) * (path.length - trim), new Vector3()));
  const side = new Vector3();
  return [-1, 1].map((sign) => {
    const line = points.map((point, i) => {
      side.subVectors(points[Math.min(i + 1, points.length - 1)], points[Math.max(i - 1, 0)]).normalize();
      return new Vector3(point.x - side.z * gauge * sign, y, point.z + side.x * gauge * sign);
    });
    return new TubeGeometry(new CatmullRomCurve3(line), points.length * 2, radius, 6);
  });
};

/** Rounded stroke between two points on the z = 0 plane. */
const stroke = (ax, ay, bx, by, radius) => {
  const direction = new Vector3(bx - ax, by - ay, 0);
  return new CapsuleGeometry(radius, direction.length(), 5, 14)
    .applyQuaternion(new Quaternion().setFromUnitVectors(UP, direction.normalize()))
    .translate((ax + bx) / 2, (ay + by) / 2, 0);
};

const brace = (sign) => {
  const points = [
    [0.3, 0.72],
    [0.08, 0.66],
    [0.02, 0.4],
    [0, 0.16],
    [-0.2, 0],
    [0, -0.16],
    [0.02, -0.4],
    [0.08, -0.66],
    [0.3, -0.72],
  ].map(([x, y]) => new Vector3((x - 0.62) * sign, y, 0));
  const ends = [points[0], points.at(-1)].map((p) => new SphereGeometry(0.11, 14, 10).translate(p.x, p.y, 0));
  return [new TubeGeometry(new CatmullRomCurve3(points), 56, 0.11, 12), ...ends];
};

const cursor = () => {
  const outline = [
    [-0.42, 0.72],
    [-0.42, -0.52],
    [-0.12, -0.26],
    [0.08, -0.74],
    [0.32, -0.64],
    [0.12, -0.18],
    [0.5, -0.16],
  ].map(([x, y]) => new Vector2(x, y));
  return new ExtrudeGeometry(new Shape(outline), {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.07,
    bevelSize: 0.07,
    bevelSegments: 5,
  }).translate(0, 0, -0.07);
};

/** Icon glyphs, each about 1.6 units tall and centred on the origin. */
export const glyphs = {
  code: () =>
    merge([
      stroke(-0.5, 0.45, -0.98, 0, 0.12),
      stroke(-0.98, 0, -0.5, -0.45, 0.12),
      stroke(0.5, 0.45, 0.98, 0, 0.12),
      stroke(0.98, 0, 0.5, -0.45, 0.12),
      stroke(-0.18, -0.62, 0.18, 0.62, 0.12),
    ]),
  braces: () => merge([...brace(1), ...brace(-1)]),
  cursor: () => merge([cursor()]),
  database: () => merge([-0.5, 0, 0.5].map((y) => new CylinderGeometry(0.62, 0.62, 0.36, 40).translate(0, y, 0)).concat([-0.25, 0.25].map((y) => new CylinderGeometry(0.5, 0.5, 0.3, 32).translate(0, y, 0)))),
  branch: () =>
    merge([
      stroke(-0.42, -0.4, -0.42, 0.4, 0.09),
      new TubeGeometry(
        new CatmullRomCurve3([
          new Vector3(-0.42, -0.3, 0),
          new Vector3(-0.1, 0, 0),
          new Vector3(0.36, 0.06, 0),
          new Vector3(0.46, 0.34, 0),
        ]),
        30,
        0.09,
        10,
      ),
      ...[
        [-0.42, -0.6],
        [-0.42, 0.6],
        [0.48, 0.56],
      ].map(([x, y]) => new TorusGeometry(0.19, 0.09, 12, 28).translate(x, y, 0)),
    ]),
};
