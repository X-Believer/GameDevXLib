import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const interiorStyles = [
  "spoke-reels", "iris", "gears", "sector-disk", "memory-array",
  "cross-rails", "punched-tape", "heat-fins", "split-optics",
] as const;

export type InteriorStyle = typeof interiorStyles[number];
type InteriorPart = "read-head" | "guides" | "medium";
type Finish = "Insert_Alloy" | "Insert_Graphite" | "Insert_Machined" | "Insert_Brass";
type Point = [number, number];

export const interiorFinishes: Record<Finish, THREE.MeshPhysicalMaterialParameters> = {
  Insert_Alloy: { color: "#85817c", roughness: 0.34, metalness: 0.47 },
  Insert_Graphite: { color: "#514d4b", roughness: 0.5, metalness: 0.24 },
  Insert_Machined: { color: "#aca295", roughness: 0.26, metalness: 0.57 },
  Insert_Brass: { color: "#b99061", roughness: 0.33, metalness: 0.46 },
};

// Hash the canonical record ID with a fixed seed. Catalog order, locale and
// new records do not affect the style of any existing record.
export function cassetteInteriorStyle(id: string): InteriorStyle {
  let hash = 2166136261;
  const key = "gdx-cassette-interiors-v1:" + id;
  for (let i = 0; i < key.length; i++) {
    hash = Math.imul(hash ^ key.charCodeAt(i), 16777619);
  }
  return interiorStyles[(hash >>> 0) % interiorStyles.length]!;
}

const fullTurn = Math.PI * 2;
const alloy: Finish = "Insert_Alloy";
const dark: Finish = "Insert_Graphite";
const machined: Finish = "Insert_Machined";
const brass: Finish = "Insert_Brass";
const coverInside = 0.171;

const polar = (cx: number, cy: number, radius: number, angle: number): Point =>
  [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius];

function arc(cx: number, cy: number, radius: number, start: number, end: number, steps: number) {
  return Array.from({ length: steps + 1 }, (_, i) => polar(cx, cy, radius, start + (end - start) * (i / steps)));
}

function circle(cx: number, cy: number, radius: number, steps = 32) {
  return arc(cx, cy, radius, 0, fullTurn, steps).slice(0, -1);
}

function sector(cx: number, cy: number, inner: number, outer: number, start: number, end: number, steps = 16) {
  return [...arc(cx, cy, outer, start, end, steps), ...arc(cx, cy, inner, end, start, steps)];
}

function rectangle(cx: number, cy: number, width: number, height: number, corner = 0.035, angle = 0): Point[] {
  const x = width / 2, y = height / 2;
  const corners: Point[] = [
    [-x + corner, -y], [x - corner, -y], [x, -y + corner], [x, y - corner],
    [x - corner, y], [-x + corner, y], [-x, y - corner], [-x, -y + corner],
  ];
  const c = Math.cos(angle), s = Math.sin(angle);
  return corners.map(([px, py]) => [cx + px * c - py * s, cy + px * s + py * c]);
}

function outline(path: THREE.Curve<THREE.Vector2>, width: number, steps = 36, offset = 0) {
  const sides = [[], []] as [Point[], Point[]];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = path.getPoint(t);
    const n = path.getTangent(t);
    const near = offset + width / 2, far = offset - width / 2;
    sides[0].push([p.x - n.y * near, p.y + n.x * near]);
    sides[1].push([p.x - n.y * far, p.y + n.x * far]);
  }
  return sides[0].concat(sides[1].reverse());
}

function shapePath<T extends THREE.Path>(path: T, points: Point[], clockwise: boolean) {
  const vectors = points.map(([x, y]) => new THREE.Vector2(x, y));
  if (THREE.ShapeUtils.isClockWise(vectors) !== clockwise) vectors.reverse();
  path.setFromPoints(vectors);
  path.closePath();
  return path;
}

type Chunk = { part: InteriorPart; finish: Finish; geometry: THREE.BufferGeometry };

function discardDegenerateFaces(geometry: THREE.BufferGeometry) {
  const positions = geometry.getAttribute("position");
  const origin = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
  const faces: number[] = [];
  for (let i = 0; i < positions.count; i += 3) {
    origin.fromBufferAttribute(positions, i);
    u.fromBufferAttribute(positions, i + 1).sub(origin);
    v.fromBufferAttribute(positions, i + 2).sub(origin);
    if (u.cross(v).lengthSq() > 1e-14) faces.push(i);
  }
  if (faces.length * 3 === positions.count) return geometry;

  // Straight sections of extruded curves may emit zero-area faces. Their
  // normals contaminate the downsampled transmission buffer behind the cover.
  const clean = new THREE.BufferGeometry();
  for (const [key, attribute] of Object.entries(geometry.attributes)) {
    const { array, itemSize } = attribute;
    const stride = 3 * itemSize;
    const output = new Float32Array(faces.length * stride);
    faces.forEach((face, index) => {
      const start = face * itemSize;
      output.set(array.subarray(start, start + stride), index * stride);
    });
    clean.setAttribute(key, new THREE.BufferAttribute(output, itemSize));
  }
  geometry.dispose();
  return clean;
}

class Insert {
  private batches = new Map<string, { part: InteriorPart; finish: Finish; pieces: THREE.BufferGeometry[] }>();

  add(part: InteriorPart, finish: Finish, geometry: THREE.BufferGeometry) {
    const key = part + ":" + finish;
    const batch = this.batches.get(key) ?? { part, finish, pieces: [] };
    batch.pieces.push(geometry);
    this.batches.set(key, batch);
  }

  plate(part: InteriorPart, finish: Finish, points: Point[], z = 0.025, depth = 0.064, holes: Point[][] = [], bevel = 0.011) {
    const shape = shapePath(new THREE.Shape(), points, true);
    shape.holes = holes.map(hole => shapePath(new THREE.Path(), hole, false));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: Math.min(depth, coverInside - z - bevel), steps: 1,
      bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: bevel >= 0.018 ? 2 : 1,
    }).translate(0, 0, z);
    this.add(part, finish, geometry);
    return geometry;
  }

  box(part: InteriorPart, finish: Finish, x: number, y: number, w: number, h: number, z = 0.025, angle = 0) {
    this.plate(part, finish, rectangle(x, y, w, h, Math.min(w / 6, h / 6, 0.045), angle), z);
  }

  ring(part: InteriorPart, finish: Finish, x: number, y: number, radius: number, bore: number, z = 0.025) {
    this.plate(part, finish, circle(x, y, radius), z, 0.058, bore ? [circle(x, y, bore)] : []);
  }

  turned(part: InteriorPart, finish: Finish, x: number, y: number, profile: Point[], segments: number) {
    const contour = [...profile, profile[0]!].map(([radius, z]) => new THREE.Vector2(radius, z));
    const geometry = new THREE.LatheGeometry(contour, segments).rotateX(Math.PI / 2).translate(x, y, 0);
    this.add(part, finish, geometry.toNonIndexed());
    geometry.dispose();
  }

  tube(part: InteriorPart, finish: Finish, path: THREE.Curve<THREE.Vector3>, radius: number, z: number, steps = 32) {
    const geometry = new THREE.TubeGeometry(path, steps, radius, 10).scale(1, 1, 0.46).translate(0, 0, z);
    this.add(part, finish, geometry.toNonIndexed());
    geometry.dispose();
  }

  chunks(): Chunk[] {
    return [...this.batches.values()].map(({ part, finish, pieces }) => {
      const geometry = discardDegenerateFaces(mergeGeometries(pieces)!);
      pieces.forEach(piece => piece.dispose());
      return { part, finish, geometry };
    });
  }
}

function screw(model: Insert, part: InteriorPart, x: number, y: number, radius = 0.05, z = 0.141, finish = machined) {
  model.plate(part, dark, circle(x, y, radius * 1.12, 16), z - 0.012, 0.018, [], 0.004);
  model.plate(part, finish, circle(x, y, radius, 16), z + 0.003, 0.020,
    [circle(x, y, radius * 0.44, 6)], 0.004);
}

function head(model: Insert, x: number, y: number, angle = 0, width = 0.48) {
  model.plate("read-head", dark, rectangle(x, y, width + 0.055, 0.35, 0.058, angle), 0.018, 0.045);
  const slit = rectangle(x, y, width * 0.57, 0.105, 0.018, angle);
  model.plate("read-head", alloy, rectangle(x, y, width, 0.32, 0.055, angle), 0.056, 0.079, [slit], 0.022);
  model.plate("read-head", dark, slit, 0.073, 0.030, [], 0.004);
  model.plate("read-head", brass, rectangle(x, y, width * 0.43, 0.026, 0.004, angle), 0.105, 0.013, [], 0.003);
  for (const side of [-1, 1]) {
    const [sx, sy] = polar(x, y, side * width * 0.37, angle);
    screw(model, "read-head", sx, sy, 0.028);
  }
}

function spokedWheel(model: Insert, x: number, y: number, r: number, spokes: number, teeth = 0) {
  const rings = Math.ceil(28 + r * 32);
  if (teeth) {
    const pitch = fullTurn / teeth;
    const profile: Point[] = [[0, 0.88], [0.15, 0.88], [0.25, 1], [0.52, 1], [0.65, 0.88]];
    const rim = Array.from({ length: teeth }, (_, i) =>
      profile.map(([lead, radius]) => polar(x, y, r * radius, (i + lead) * pitch))).flat();
    model.plate("guides", alloy, rim, 0.021, 0.085, [circle(x, y, r * 0.71, rings)], 0.019);
  }
  const edge = teeth ? 0.872 : 1;
  model.turned("guides", teeth ? alloy : machined, x, y, [
    [r * 0.70, 0.023], [r * (edge - 0.03), 0.006], [r * edge, 0.030],
    [r * edge, 0.117], [r * (edge - 0.025), 0.151],
    [r * (edge - 0.075), 0.151], [r * (edge - 0.088), 0.126],
    [r * (edge - 0.107), 0.126], [r * (edge - 0.119), 0.145],
    [r * 0.73, 0.145], [r * 0.70, 0.117],
  ], rings);
  const spoke: Point[] = [[0.19,-0.077],[0.36,-0.069],[0.62,-0.103],[0.73,-0.132],
    [0.76,-0.105],[0.76,0.105],[0.73,0.132],[0.62,0.103],[0.36,0.069],[0.19,0.077]];
  for (let i = 0; i < spokes; i++) {
    const angle = i * fullTurn / spokes + 0.38;
    const c = Math.cos(angle), s = Math.sin(angle);
    model.plate("guides", alloy, spoke.map(([px, py]) =>
      [x + r * (px * c - py * s), y + r * (px * s + py * c)]), 0.023, 0.082, [], 0.022 * r);
  }
  model.turned("guides", machined, x, y, [
    [r * 0.13, 0.025], [r * 0.34, 0.025], [r * 0.34, 0.096], [r * 0.28, 0.143],
    [r * 0.20, 0.157], [r * 0.16, 0.136], [r * 0.13, 0.114],
  ], 28);
  if (teeth) screw(model, "guides", x, y, r * 0.12, 0.101, alloy);
}

const buildInterior: Record<InteriorStyle, (model: Insert) => void> = {
  "spoke-reels": model => {
    const ribbon = new THREE.CubicBezierCurve(
      new THREE.Vector2(-0.85, 1.14), new THREE.Vector2(-0.24, 0.32),
      new THREE.Vector2(0.62, 0.72), new THREE.Vector2(1.13, 1.88),
    );
    model.plate("medium", dark, outline(ribbon, 0.24, 44), 0.005, 0.034);
    model.plate("medium", alloy, outline(ribbon, 0.191, 44), 0.041, 0.019, [], 0.006);
    spokedWheel(model, -0.84, 1.70, 0.99, 3);
    spokedWheel(model, 1.12, 2.24, 0.57, 3);
    model.plate("guides", dark, [[0.13,0.65],[0.20,0.91],[0.42,0.91],[0.51,0.65]], 0.036, 0.088, [], 0.018);
    screw(model, "guides", 0.31, 0.86, 0.12, 0.14, brass);
    model.plate("guides", brass, rectangle(0.131,1.61,0.083,0.153,0.014,-0.08), 0.146, 0.012);
    head(model, 0.14, 0.69, 0.16, 0.34);
  },
  iris: model => {
    const x = -0.75, y = 1.68;
    model.turned("guides", alloy, x, y, [
      [0.88,0.018],[1.03,0.018],[1.07,0.054],[1.07,0.113],[1.024,0.155],
      [0.939,0.155],[0.912,0.122],[0.88,0.082],
    ], 62);
    model.plate("guides", alloy, rectangle(0.60,1.66,0.96,0.24,0.067), 0.037, 0.091, [], 0.022);
    for (let i = 0; i < 6; i++) {
      const angle = i * fullTurn / 6;
      const point = (radius: number, turn: number) => new THREE.Vector2(...polar(x,y,radius,angle + turn));
      const edge = new THREE.QuadraticBezierCurve(point(0.385,0), point(0.543,-0.43), point(0.918,-0.64));
      const lip = new THREE.QuadraticBezierCurve(point(0.919,0.98), point(0.53,1.07), point(0.385,fullTurn / 6));
      const blade = [
        ...edge.getPoints(10).map(p => p.toArray() as Point),
        ...arc(x, y, 0.918, angle - 0.64, angle + 0.98, 16).slice(1),
        ...lip.getPoints(8).slice(1).map(p => p.toArray() as Point),
      ];
      model.plate("medium", i % 2 ? alloy : machined, blade, 0.021 + i * 0.012, 0.016, [], 0.006);
    }
    for (const angle of [0.42, 2.55, 4.63]) {
      const [sx, sy] = polar(x, y, 0.98, angle);
      screw(model, "guides", sx, sy, 0.061, 0.144, brass);
    }
    const slit = rectangle(1.31, 1.64, 0.16, 0.64, 0.024);
    model.plate("read-head", dark, rectangle(1.31, 1.64, 0.91, 1.04, 0.12), 0.013, 0.051, [], 0.028);
    model.plate("read-head", alloy, rectangle(1.31, 1.64, 0.77, 0.90, 0.10), 0.071, 0.054, [slit], 0.03);
    model.plate("read-head", dark, slit, 0.081, 0.018, [], 0.005);
    model.plate("read-head", machined, rectangle(1.31, 1.64, 0.039, 0.47, 0.006), 0.095, 0.011, [], 0.003);
    for (const sx of [1.04, 1.58]) {
      for (const sy of [1.34, 1.94]) screw(model, "read-head", sx, sy, 0.041, 0.141, brass);
    }
  },
  gears: model => {
    spokedWheel(model, -0.83, 1.53, 0.99, 5, 24);
    spokedWheel(model, 1.10, 2.30, 0.65, 5, 16);
    spokedWheel(model, 0.33, 1.89, 0.29, 3, 8);
    model.ring("medium", dark, -0.83, 1.53, 0.63, 0.51, -0.027);
    model.plate("medium", brass, sector(-0.83, 1.53, 0.769, 0.845, 4.79, 5.4, 14), 0.148, 0.014, [], 0.007);
    head(model, 1.28, 1.18, -0.24);
  },
  "sector-disk": model => {
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      const start = a + 0.040, end = a + Math.PI / 2 - 0.040;
      model.plate("medium", dark, sector(-0.63, 1.67, 0.37, 1.05, start, end, 24), 0.004, 0.068, [], 0.014);
      for (const [inner, outer] of [[0.392,0.56],[0.583,0.75],[0.774,1.036]]) {
        model.plate("medium", alloy, sector(-0.63, 1.67, inner!, outer!, start, end, 24), 0.076, 0.037, [], 0.009);
      }
      if (i === 3) model.plate("medium", brass,
        sector(-0.63, 1.67, 0.979, 1.038, start, end - 0.19, 20), 0.114, 0.014, [], 0.007);
    }
    model.ring("guides", dark, -0.63, 1.67, 0.42, 0.34, -0.028);
    model.turned("guides", machined, 1.31, 1.88, [
      [0.10,0.005],[0.25,0.005],[0.25,0.072],[0.212,0.110],[0.11,0.110],[0.10,0.085],
    ], 32);
    model.plate("read-head", alloy, rectangle(0.78,1.57,1.28,0.17,0.045,0.525), 0.090, 0.048, [], 0.022);
    screw(model, "read-head", 1.31, 1.88, 0.092, 0.139, brass);
    model.plate("read-head", brass, rectangle(0.26,1.26,0.19,0.123,0.029,0.525), 0.138, 0.019, [], 0.007);
  },
  "memory-array": model => {
    for (const x of [-1.23, 0, 1.23]) {
      for (const y of [1.12, 2.24]) {
        const edge = y < 1.5 ? 1 : -1;
        model.plate("guides", alloy, rectangle(x, y, 1.14, 0.90, 0.117), 0.012, 0.064,
          [rectangle(x, y, 1.016, 0.79, 0.093)], 0.014);
        model.plate("medium", dark, rectangle(x, y, 1.006, 0.78, 0.095), 0.044, 0.052, [], 0.018);
        model.plate("medium", alloy, rectangle(x, y, 0.929, 0.705, 0.082), 0.097, 0.044, [], 0.022);
        model.plate("medium", dark, rectangle(x, y, 0.82, 0.61, 0.064), 0.136, 0.025, [], 0.007);
        for (const pin of [-0.092,0.092]) {
          model.plate("read-head", brass, rectangle(x + pin,y + edge * 0.435,0.112,0.172,0.012), 0.053, 0.046);
        }
      }
    }
    model.plate("read-head", dark, rectangle(0, 1.68, 3.64, 0.24, 0.037), 0.015, 0.050, [], 0.015);
    model.plate("read-head", alloy, rectangle(0, 1.68, 3.52, 0.098, 0.019), 0.072, 0.037);
    for (const x of [-1.72,1.72]) screw(model, "read-head", x, 1.68, 0.042, 0.113);
  },
  "cross-rails": model => {
    model.plate("guides", alloy, rectangle(0, 1.72, 3.76, 0.205, 0.04), 0.009, 0.054, [], 0.02);
    model.plate("guides", dark, rectangle(0.57, 1.83, 0.199, 2.69, 0.039), 0.046, 0.052, [], 0.02);
    for (const edge of [-0.067, 0.067]) {
      model.plate("guides", machined, rectangle(0, 1.72 + edge, 3.64, 0.026, 0.004), 0.067, 0.014, [], 0.005);
      model.plate("guides", machined, rectangle(0.57 + edge, 1.83, 0.023, 2.58, 0.005), 0.096, 0.014, [], 0.006);
    }
    for (const x of [-1.76,1.76]) screw(model, "guides", x, 1.72, 0.049, 0.083);
    for (const y of [0.64,3.02]) screw(model, "guides", 0.57, y, 0.046, 0.104);
    model.plate("medium", alloy, rectangle(0.57,1.71,0.12,0.46,0.02), 0.102, 0.025);
    const opening = rectangle(0.57, 1.72, 0.466, 0.419, 0.036);
    model.plate("read-head", dark, rectangle(0.57,1.72,0.84,0.74,0.085), 0.054, 0.059, [opening], 0.015);
    model.plate("read-head", alloy, rectangle(0.57,1.72,0.795,0.691,0.076), 0.114, 0.030, [opening], 0.018);
    model.plate("read-head", brass, rectangle(0.57,2.004,0.34,0.049,0.01), 0.151, 0.012, [], 0.004);
    for (const x of [0.25, 0.89]) {
      for (const y of [1.45, 1.99]) screw(model, "read-head", x, y, 0.044, 0.144, brass);
    }
  },
  "punched-tape": model => {
    const tape = new THREE.Path();
    tape.moveTo(-1.31, 2.07);
    tape.lineTo(-1.31, 1.55);
    tape.absarc(-0.90, 1.55, 0.41, Math.PI, Math.PI * 1.5);
    tape.lineTo(0.90, 1.14);
    tape.absarc(0.90, 1.55, 0.41, Math.PI * 1.5, Math.PI * 2);
    tape.lineTo(1.31, 2.07);
    const holes: Point[][] = [];
    // Cut the sprocket holes on the outside of the same path, including the corners.
    for (let i = 1; i <= 24; i++) {
      const t = i / 25;
      const point = tape.getPointAt(t);
      const tangent = tape.getTangentAt(t);
      holes.push(rectangle(
        point.x + tangent.y * 0.071, point.y - tangent.x * 0.071,
        0.08, 0.061, 0.009, Math.atan2(tangent.y, tangent.x),
      ));
    }
    model.plate("medium", alloy, outline(tape, 0.284, 84), 0.014, 0.044, holes, 0.009);
    model.plate("medium", dark, outline(tape, 0.054, 76, 0.037), 0.060, 0.009, [], 0.003);

    for (const side of [-1, 1]) {
      const pod = side * 1.31;
      const roller = side * 0.90;
      model.plate("guides", dark, rectangle(pod, 2.20, 1.13, 1.00, 0.169), 0.006, 0.067, [], 0.022);
      model.plate("guides", alloy, rectangle(pod, 2.22, 1.00, 0.86, 0.133), 0.066, 0.046,
        [circle(pod, 2.22, 0.31, 36)], 0.022);
      model.turned("guides", machined, pod, 2.22, [
        [0.103, 0.041], [0.286, 0.041], [0.291, 0.092], [0.26, 0.123],
        [0.205, 0.123], [0.181, 0.100], [0.13, 0.100], [0.103, 0.12],
      ], 42);
      screw(model, "guides", pod, 2.22, 0.089, 0.102, brass);
      // Inner mounting screws and a dark mouth where the tape enters the housing.
      screw(model, "guides", pod - side * 0.36, 2.46, 0.04, 0.124);
      model.plate("guides", dark, rectangle(pod, 1.817, 0.33, 0.066, 0.016), 0.126, 0.013);
      model.turned("guides", alloy, roller, 1.55, [
        [0.060, 0.021], [0.246, 0.021], [0.268, 0.048], [0.252, 0.102],
        [0.215, 0.115], [0.091, 0.115], [0.060, 0.090],
      ], 40);
      screw(model, "guides", roller, 1.55, 0.065, 0.108);
    }
    model.plate("read-head", dark, rectangle(0, 1.13, 0.91, 0.47, 0.081), 0.061, 0.045, [], 0.018);
    head(model, 0, 1.13, 0, 0.72);
  },
  "heat-fins": model => {
    const left: Point[] = [[-1.92,0.76],[-1.72,0.58],[-0.38,0.78],[-0.14,1.12],[-0.30,2.70],[-1.62,2.56],[-1.90,2.30]];
    const right: Point[] = [[0.19,1.25],[0.45,0.93],[1.69,1.08],[1.94,1.38],[1.94,2.80],[1.67,3.01],[0.38,2.81],[0.19,2.48]];
    const leftOpening: Point[] = [[-1.76,0.86],[-1.64,0.74],[-0.48,0.92],[-0.30,1.16],[-0.44,2.54],[-1.54,2.40],[-1.74,2.23]];
    const rightOpening: Point[] = [[0.35,1.30],[0.52,1.09],[1.62,1.23],[1.79,1.44],[1.79,2.72],[1.62,2.85],[0.48,2.68],[0.35,2.43]];
    // The open chassis supports the fin stacks while leaving them legible in the front exploded view.
    model.plate("guides", dark, left, -0.016, 0.043, [leftOpening], 0.022);
    model.plate("guides", dark, right, -0.016, 0.043, [rightOpening], 0.022);
    model.plate("guides", alloy, [[-1.85,0.76],[-1.72,0.64],[-0.37,0.84],[-0.25,1.06],[-0.46,1.03],[-1.74,0.82]], 0.035, 0.045, [], 0.017);
    model.plate("guides", alloy, [[0.31,2.68],[0.43,2.91],[1.68,3.07],[1.84,2.92],[1.67,2.88],[0.48,2.73]], 0.035, 0.045, [], 0.017);
    for (const [x, y] of [[-1.74,0.77],[-0.42,0.95],[0.52,2.82],[1.66,2.98]]) {
      screw(model, "guides", x!, y!, 0.052, 0.087);
    }

    function fin(x: number, bottom: number, top: number, width: number, lean: number) {
      const edge = width / 2;
      const midline = (y: number) => x + lean * (y - bottom);
      const vertex = (dx: number, y: number): Point => [midline(y) + dx, y];
      const blade = model.plate("medium", alloy, [
        vertex(-edge + 0.045, bottom), vertex(edge - 0.02, bottom + 0.09),
        vertex(edge, top - 0.14), vertex(edge - 0.054, top),
        vertex(-edge + 0.045, top - 0.043), vertex(-edge, bottom + 0.18),
      ], 0.055, 0.055, [], 0.023);
      const lip = model.plate("medium", machined, [
        vertex(edge - 0.079, bottom + 0.17), vertex(edge - 0.039, bottom + 0.19),
        vertex(edge - 0.036, top - 0.14), vertex(edge - 0.077, top - 0.052),
      ], 0.128, 0.015, [], 0.006);
      // A shallow face angle gives each fin a broad highlight next to a dark channel.
      const slope = new THREE.Matrix4().set(
        1, 0, 0, 0,
        0, 1, 0, 0,
        0.13, -0.13 * lean, 1, -0.13 * (x - lean * bottom),
        0, 0, 0, 1,
      );
      blade.applyMatrix4(slope);
      lip.applyMatrix4(slope);
    }
    for (let i = 0; i < 5; i++) {
      fin(-1.69 + 0.293 * i, 0.87 + 0.053 * i, 2.43 + 0.057 * i, 0.207, -0.045);
    }
    for (let i = 0; i < 4; i++) {
      fin(0.45 + 0.335 * i, 1.23 + 0.061 * i, 2.66 + 0.058 * i, 0.253, 0.078);
    }
    const coupling = [[-0.52,1.58],[-0.45,1.82],[-0.14,1.99],[0.12,1.99],
      [0.45,2.22],[0.61,2.07],[0.55,1.86],[0.19,1.61],[-0.10,1.61],[-0.38,1.43]] as Point[];
    model.plate("read-head", dark, coupling, 0.088, 0.044, [], 0.016);
    model.plate("read-head", brass, [[-0.42,1.64],[-0.33,1.75],[-0.12,1.89],[0.10,1.89],
      [0.44,2.11],[0.49,2.03],[0.16,1.80],[-0.09,1.80],[-0.39,1.54]], 0.143, 0.014, [], 0.008);
    for (const [x, y] of [[-0.39,1.64],[0.45,2.03]]) {
      screw(model, "read-head", x!, y!, 0.047, 0.142, alloy);
    }
  },
  "split-optics": model => {
    for (const end of [0.92, 1.68, 2.44]) {
      const start = 1.68 + (end - 1.68) * 0.38;
      const line = new THREE.CubicBezierCurve3(
        new THREE.Vector3(-1.44, start, 0), new THREE.Vector3(-0.30, start, 0),
        new THREE.Vector3(-0.68, end, 0), new THREE.Vector3(1.60, end, 0),
      );
      model.tube("medium", alloy, line, 0.099, 0.077);
      model.plate("guides", dark, rectangle(1.72,end,0.43,0.335,0.07), 0.011, 0.071, [], 0.02);
      const socket = (x: number, to: number) =>
        new THREE.LineCurve3(new THREE.Vector3(x,end,0),new THREE.Vector3(to,end,0));
      model.tube("guides", machined, socket(1.46,1.69), 0.121, 0.076, 1);
      model.tube("guides", brass, socket(1.53,1.65), 0.147, 0.077, 1);
      screw(model, "guides", 1.87, end, 0.046, 0.082);
    }
    model.plate("read-head", dark, rectangle(-1.59,1.68,0.69,0.83,0.094), 0.031, 0.064, [], 0.021);
    model.plate("read-head", alloy, rectangle(-1.59,1.68,0.598,0.72,0.072), 0.091, 0.045, [], 0.026);
    for (const x of [-1.78,-1.40]) {
      for (const y of [1.43,1.93]) screw(model, "read-head", x, y, 0.041);
    }
  },
};

export class CassetteInteriors {
  private cache = new Map<InteriorStyle, Chunk[]>();

  meshes(style: InteriorStyle, copyGeometry = false) {
    let chunks = this.cache.get(style);
    if (!chunks) {
      const model = new Insert();
      buildInterior[style](model);
      chunks = model.chunks();
      this.cache.set(style, chunks);
    }
    return chunks.map(({ part, finish, geometry }) => {
      const mesh = new THREE.Mesh(copyGeometry ? geometry.clone() : geometry);
      mesh.userData.surface = finish;
      mesh.userData.assemblyPart = part;
      mesh.userData.cassetteInterior = style;
      return mesh;
    });
  }

  dispose() {
    for (const chunks of this.cache.values()) {
      chunks.forEach(chunk => chunk.geometry.dispose());
    }
    this.cache.clear();
  }
}

export function retainCassetteEdgeGeometry(geometry: THREE.BufferGeometry) {
  const index = geometry.getIndex()!;
  const position = geometry.getAttribute("position");
  const frameTriangles: number[] = [];
  for (let offset = 0; offset < index.count; offset += 3) {
    const triangle = [index.getX(offset), index.getX(offset + 1), index.getX(offset + 2)];
    // The archive GLB combines raised original reel edges, the perimeter and
    // its lower-right engraving. Keep the perimeter and lower-right detail.
    if (!triangle.every(i => position.getY(i) > 0.8 && position.getZ(i) > 0.012)) {
      frameTriangles.push(...triangle);
    }
  }
  geometry.setIndex(frameTriangles);
}
