import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

export const interiorStyles = [
  "spoke-reels", "iris", "gears", "sector-disk", "memory-array",
  "cross-rails", "punched-tape", "heat-fins", "split-optics",
] as const;

export type InteriorStyle = typeof interiorStyles[number];
type InteriorPart = "read-head" | "guides" | "medium";
type Finish = "Insert_Alloy" | "Insert_Graphite" | "Insert_Brass";
type Point = [number, number];

export const interiorFinishes: Record<Finish, THREE.MeshPhysicalMaterialParameters> = {
  Insert_Alloy: { color: "#8e857c", roughness: 0.43, metalness: 0.36 },
  Insert_Graphite: { color: "#554946", roughness: 0.55, metalness: 0.17 },
  Insert_Brass: { color: "#b99061", roughness: 0.4, metalness: 0.4 },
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

function outline(path: THREE.Curve<THREE.Vector2>, width: number, steps = 36) {
  const sides = [[], []] as [Point[], Point[]];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = path.getPoint(t);
    const n = path.getTangent(t);
    const x = -n.y * width / 2, y = n.x * width / 2;
    sides[0].push([p.x + x, p.y + y]);
    sides[1].push([p.x - x, p.y - y]);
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
  private batches = new Map<string, { part: InteriorPart; finish: Finish; pieces: THREE.ExtrudeGeometry[] }>();

  plate(part: InteriorPart, finish: Finish, points: Point[], z = 0.025, depth = 0.064, holes: Point[][] = [], bevel = 0.011) {
    const shape = shapePath(new THREE.Shape(), points, true);
    shape.holes = holes.map(hole => shapePath(new THREE.Path(), hole, false));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: Math.min(depth, coverInside - z - bevel), steps: 1,
      bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1,
    }).translate(0, 0, z);
    const key = part + ":" + finish;
    const batch = this.batches.get(key) ?? { part, finish, pieces: [] };
    batch.pieces.push(geometry);
    this.batches.set(key, batch);
  }

  box(part: InteriorPart, finish: Finish, x: number, y: number, w: number, h: number, z = 0.025, angle = 0) {
    this.plate(part, finish, rectangle(x, y, w, h, Math.min(w / 6, h / 6, 0.045), angle), z);
  }

  ring(part: InteriorPart, finish: Finish, x: number, y: number, radius: number, bore: number, z = 0.025) {
    this.plate(part, finish, circle(x, y, radius), z, 0.058, bore ? [circle(x, y, bore)] : []);
  }

  chunks(): Chunk[] {
    return [...this.batches.values()].map(({ part, finish, pieces }) => {
      const geometry = discardDegenerateFaces(mergeGeometries(pieces)!);
      pieces.forEach(piece => piece.dispose());
      return { part, finish, geometry };
    });
  }
}

function head(model: Insert, x: number, y: number, angle = 0, width = 0.48) {
  model.box("read-head", alloy, x, y, width, 0.33, 0.071, angle);
  model.plate("read-head", dark, rectangle(x, y, width * 0.64, 0.12, 0.017, angle), 0.134, 0.013);
  model.plate("read-head", brass, rectangle(x, y, width * 0.40, 0.025, 0.004, angle), 0.158, 0.007, [], 0.003);
}

function spokedWheel(model: Insert, x: number, y: number, r: number, spokes: number, teeth = 0) {
  const rim: Point[] = teeth
    ? Array.from({ length: teeth * 4 }, (_, i) => polar(x, y, r * (i % 4 === 1 || i % 4 === 2 ? 1 : 0.86), i * fullTurn / (teeth * 4)))
    : circle(x, y, r, 44);
  model.plate("guides", alloy, rim, 0.063, 0.055, [circle(x, y, r * 0.72)]);
  for (let i = 0; i < spokes; i++) {
    const angle = i * fullTurn / spokes + 0.38;
    const [sx, sy] = polar(x, y, r * 0.47, angle);
    model.box("guides", alloy, sx, sy, r * 0.56, r * 0.20, 0.060, angle);
  }
  model.ring("guides", alloy, x, y, r * 0.32, r * 0.15, 0.075);
}

const buildInterior: Record<InteriorStyle, (model: Insert) => void> = {
  "spoke-reels": model => {
    const ribbon = new THREE.CubicBezierCurve(
      new THREE.Vector2(-0.85, 1.14), new THREE.Vector2(-0.24, 0.32),
      new THREE.Vector2(0.62, 0.72), new THREE.Vector2(1.13, 1.88),
    );
    model.plate("medium", dark, outline(ribbon, 0.23), 0.005, 0.042);
    spokedWheel(model, -0.84, 1.70, 0.99, 3);
    spokedWheel(model, 1.12, 2.24, 0.57, 3);
    model.ring("guides", brass, 0.31, 0.86, 0.14, 0.060, 0.071);
    head(model, 0.14, 0.69, 0.16, 0.34);
  },
  iris: model => {
    const x = -0.75, y = 1.68;
    model.ring("guides", alloy, x, y, 1.06, 0.90, 0.064);
    model.box("guides", alloy, 0.61, 1.66, 0.85, 0.19, 0.057);
    for (let i = 0; i < 6; i++) {
      const angle = i * fullTurn / 6;
      const blade = [
        ...arc(x, y, 0.89, angle - 0.21, angle + 0.86, 8),
        polar(x, y, 0.57, angle + 0.86),
        polar(x, y, 0.38, angle + 0.53),
        polar(x, y, 0.32, angle),
        polar(x, y, 0.64, angle - 0.20),
      ];
      model.plate("medium", i % 2 ? alloy : dark, blade, 0.003 + i * 0.009, 0.04);
    }
    for (const angle of [0.42, 2.55, 4.63]) {
      const [sx, sy] = polar(x, y, 0.98, angle);
      model.ring("guides", brass, sx, sy, 0.063, 0, 0.102);
    }
    head(model, 1.27, 1.66, Math.PI / 2, 0.82);
  },
  gears: model => {
    spokedWheel(model, -0.80, 1.58, 0.90, 4, 24);
    spokedWheel(model, 1.08, 2.26, 0.64, 4, 18);
    spokedWheel(model, 0.33, 1.83, 0.30, 3, 10);
    model.ring("medium", dark, -0.80, 1.58, 0.58, 0.39, -0.018);
    model.plate("medium", brass, sector(-0.8, 1.58, 0.65, 0.78, 4.65, 5.29, 10), 0.103, 0.025);
    head(model, 1.28, 1.18, -0.24);
  },
  "sector-disk": model => {
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2;
      model.plate("medium", i === 3 ? dark : alloy, sector(-0.63, 1.67, 0.37, 1.03, a + 0.045, a + 1.52), 0.029, 0.055);
      model.plate("medium", i === 3 ? brass : dark,
        sector(-0.63, 1.67, 0.89, 0.928, a + 0.06, a + 1.50), 0.087, 0.008, [], 0.003);
    }
    model.ring("guides", dark, -0.63, 1.67, 0.44, 0.27, -0.030);
    model.ring("guides", alloy, 1.31, 1.88, 0.26, 0.095, 0.006);
    model.box("read-head", alloy, 0.87, 1.61, 1.04, 0.14, 0.073, 0.53);
    model.box("read-head", brass, 0.43, 1.35, 0.24, 0.13, 0.135, 0.53);
  },
  "memory-array": model => {
    for (const x of [-1.23, 0, 1.23]) {
      for (const y of [1.12, 2.24]) {
        model.plate("guides", alloy, rectangle(x, y, 1.12, 0.91, 0.115), 0.006, 0.026,
          [rectangle(x, y, 1.00, 0.79, 0.093)]);
        model.plate("medium", dark, rectangle(x, y, 0.96, 0.75, 0.085), 0.049, 0.064, [], 0.030);
        model.box("read-head", brass, x, y < 1.5 ? y + 0.44 : y - 0.44, 0.19, 0.085, 0.040);
      }
    }
    model.box("read-head", alloy, 0, 1.68, 3.55, 0.16, 0.061);
  },
  "cross-rails": model => {
    for (const offset of [-0.091, 0.091]) {
      model.box("guides", alloy, 0, 1.72 + offset, 3.71, 0.081, 0.021);
      model.box("guides", alloy, 0.57 + offset, 1.82, 0.081, 2.56, 0.026);
    }
    for (const x of [-1.8, 1.8]) model.box("guides", dark, x, 1.72, 0.17, 0.35, 0.048);
    model.box("medium", dark, 0.57, 1.72, 0.34, 0.35, 0.084);
    model.plate("read-head", alloy, rectangle(0.57, 1.72, 0.84, 0.74, 0.09), 0.091, 0.062,
      [rectangle(0.57, 1.72, 0.48, 0.42, 0.035)]);
    model.box("read-head", brass, 0.57, 2.0, 0.46, 0.065, 0.124);
    for (const x of [0.25, 0.89]) {
      for (const y of [1.45, 1.99]) model.ring("read-head", brass, x, y, 0.046, 0, 0.133);
    }
  },
  "punched-tape": model => {
    const tape = new THREE.Path();
    tape.moveTo(-1.78, 2.68);
    tape.lineTo(1.53, 2.68);
    tape.quadraticCurveTo(1.98, 2.68, 1.56, 2.47);
    tape.lineTo(-1.48, 1.06);
    tape.quadraticCurveTo(-1.97, 0.80, -1.48, 0.79);
    tape.lineTo(1.75, 0.79);
    const holes: Point[][] = [];
    for (let i = 0; i < 16; i++) {
      const x = -1.59 + i * 0.195;
      holes.push(rectangle(x, 2.75, 0.079, 0.069, 0.009));
      holes.push(rectangle(x + 0.10, 0.72, 0.079, 0.069, 0.009));
    }
    for (let i = 0; i < 14; i++) {
      const t = (i + 1) / 15;
      holes.push(rectangle(THREE.MathUtils.lerp(-1.48, 1.56, t), THREE.MathUtils.lerp(1.06, 2.47, t) + 0.060, 0.078, 0.062, 0.008, 0.43));
    }
    model.plate("medium", alloy, outline(tape, 0.265, 112), 0.022, 0.048, holes, 0.006);
    for (const [x, y] of [[-1.77, 2.68], [1.63, 2.58], [-1.59, 0.92], [1.77, 0.79]]) {
      model.ring("guides", dark, x!, y!, 0.18, 0, 0.040);
      model.ring("guides", brass, x!, y!, 0.085, 0.034, 0.092);
    }
    head(model, 0.10, 1.77, -1.13, 0.67);
  },
  "heat-fins": model => {
    for (const [start, end, y, count] of [[-1.86, -0.28, 0.84, 4], [-0.28, 1.82, 0.84, 5]]) {
      for (let i = 0; i < count!; i++) {
        const row = y! + i * 0.39;
        model.plate("medium", i % 2 ? alloy : dark, [
          [start!, row + 0.31], [end!, row + 0.31], [end! - 0.19, row + 0.05],
          [start! + 0.15, row - 0.04], [start!, row + 0.02],
        ], 0.054, 0.05, [], 0.021);
      }
    }
    model.box("guides", alloy, 0, 0.71, 3.82, 0.10, 0.013);
    model.box("guides", dark, 1.81, 1.68, 0.095, 1.90, 0.033);
    model.box("read-head", brass, -0.26, 1.67, 0.21, 2.04, 0.073);
    for (const y of [0.73, 2.61]) model.ring("read-head", dark, -0.26, y, 0.061, 0.025, 0.148);
  },
  "split-optics": model => {
    for (const end of [0.92, 1.68, 2.44]) {
      const line = new THREE.CubicBezierCurve(
        new THREE.Vector2(-1.44, 1.68 + (end - 1.68) / 7),
        new THREE.Vector2(-0.75, 1.68), new THREE.Vector2(-0.67, end),
        new THREE.Vector2(1.60, end),
      );
      model.plate("medium", dark, outline(line, 0.22), 0.046, 0.049, [], 0.023);
      model.plate("medium", alloy, outline(line, 0.035), 0.100, 0.014);
      model.box("guides", alloy, 1.69, end, 0.45, 0.30, 0.041);
      model.box("guides", brass, 1.54, end, 0.12, 0.32, 0.078);
    }
    head(model, -1.47, 1.68, Math.PI / 2, 0.63);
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
