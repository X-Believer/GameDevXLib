import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { editionIndex } from "./cassette-editions";

type Point = readonly [x: number, y: number];
type Metal = "brass" | "steel" | "slate" | "bed";
const metals: Record<Metal, string> = {
  brass: "#c9ad7a",
  steel: "#a8bbba",
  slate: "#50666c",
  bed: "#35454a",
};

// All dimensions are relative to the insert under the cassette's front glass.
const unit = 0.035;
const xAt = (x: number) => (x - 50) * unit + 0.06;
const yAt = (y: number) => (27 - y) * unit + 1.74;

class Inlay {
  private pieces: THREE.BufferGeometry[] = [];

  private add(geometry: THREE.BufferGeometry, metal: Metal) {
    const color = new THREE.Color(metals[metal]);
    const values = new Float32Array(geometry.attributes.position.count * 3);
    for (let i = 0; i < values.length; i += 3) color.toArray(values, i);
    geometry.setAttribute("color", new THREE.BufferAttribute(values, 3));
    this.pieces.push(geometry);
  }

  plate(x: number, y: number, w: number, h: number, metal: Metal = "slate", face = 0.078) {
    this.add(new THREE.BoxGeometry(w * unit, h * unit, 0.031)
      .translate(xAt(x + w / 2), yAt(y + h / 2), face - 0.0155), metal);
  }

  line(points: readonly Point[], metal: Metal = "steel", width = 2.4) {
    const height = {brass: 0.124, steel: 0.121, slate: 0.118, bed: 0.115}[metal];
    for (let i = 1; i < points.length; i++) {
      const [x1, y1] = points[i - 1];
      const [x2, y2] = points[i];
      const length = Math.hypot(x2 - x1, y2 - y1);
      this.add(new THREE.BoxGeometry((length + width * 0.6) * unit, width * unit, 0.039)
        .rotateZ(Math.atan2(y1 - y2, x2 - x1))
        .translate(xAt((x1 + x2) / 2), yAt((y1 + y2) / 2), height), metal);
    }
  }

  frame(x: number, y: number, w: number, h: number, metal: Metal = "steel") {
    this.line([[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]], metal);
  }

  contacts(x: number, y: number, count: number, width = 6) {
    for (let i = 0; i < count; i++) this.plate(x + (width + 3) * i, y, width, 2, "brass", 0.114);
  }

  rivet(x: number, y: number, radius = 1.7) {
    this.add(new THREE.CylinderGeometry(radius * unit, radius * unit, 0.031, 8)
      .rotateX(Math.PI / 2).translate(xAt(x), yAt(y), 0.086), "steel");
  }

  build() {
    const retained = mergeGeometries(this.pieces)!;
    for (const piece of this.pieces) piece.dispose();
    return retained;
  }
}

// The order follows the archive edition marks. Each insert uses the same metal
// and fastener family, with a different layout machined into the inner plate.
const motifs = [
  (m: Inlay) => { // General archive: indexing channels
    for (const y of [11, 22, 33]) m.frame(16, y, 68, 7);
    m.contacts(18, 44, 7);
  },
  (m: Inlay) => { // Chapter study: a spread with a spine
    m.plate(13, 10, 74, 35);
    m.line([[50,16],[36,10],[13,11],[13,39],[35,39],[50,45],[65,39],[87,39],[87,11],[64,10],[50,16],[50,45]], "steel", 3);
    for (const y of [19, 25, 31]) {
      m.line([[20,y],[35,y],[43,y+3]], "slate", 1.6);
      m.line([[57,y+3],[66,y],[80,y]], "brass", 1.6);
    }
  },
  (m: Inlay) => { // Course: storyboard frames
    m.frame(13, 13, 21, 25); m.frame(39, 13, 21, 25); m.frame(65, 13, 21, 25);
    m.line([[18,32],[27,24],[29,27]]); m.line([[45,28],[54,22],[54,33]], "brass");
    m.line([[71,31],[75,24],[80,29]]);
    m.contacts(13, 44, 9, 5);
  },
  (m: Inlay) => { // Jam: modular building blocks
    for (const [x,y,w,h] of [[14,17,17,13],[34,9,15,21],[52,25,13,19],[68,15,17,14],[14,33,35,11],[68,32,17,12]])
      m.plate(x,y,w,h,"steel",0.115);
    m.line([[20,23],[40,23],[40,38],[75,38],[75,21]], "brass");
  },
  (m: Inlay) => { // GDC deep dive: signal on a recording grid
    m.frame(12, 10, 76, 33, "slate");
    for (const x of [26, 38, 50, 62, 74]) m.plate(x, 11, 1, 31);
    m.line([[14,29],[23,29],[29,24],[35,34],[43,14],[51,39],[59,20],[66,27],[76,27],[85,22]], "brass", 3.2);
    m.contacts(22, 47, 7);
  },
  (m: Inlay) => { // GDC yearbook: chronological register
    m.line([[16,30],[31,30],[37,22],[62,22],[68,30],[84,30]], "brass", 3);
    for (const [x,y] of [[19,30],[31,30],[44,22],[57,22],[70,30],[81,30]]) m.rivet(x,y,3);
    for (const x of [16,30,44,58,72]) m.plate(x, 12, 9, 4);
    m.contacts(25, 42, 6);
  },
  (m: Inlay) => { // Interview: question and follow-up branches
    m.frame(12, 17, 23, 18); m.frame(64, 9, 24, 13); m.frame(64, 30, 24, 13);
    m.line([[35,26],[49,26],[54,16],[64,16]], "brass", 3);
    m.line([[49,26],[54,36],[64,36]]);
    m.contacts(18, 24, 2, 4); m.contacts(69, 14, 2, 4); m.contacts(69, 35, 2, 4);
  },
  (m: Inlay) => { // Tutorial guide: directional traces
    for (const y of [12, 24, 36]) {
      m.line([[15,y+5],[46,y+5],[57,y-1],[74,y-1]], "steel", 3);
      m.line([[72,y-5],[82,y-1],[72,y+3]], "brass", 3);
    }
  },
  (m: Inlay) => { // Resource guide: component matrix
    for (const x of [14, 34, 54, 74])
      for (const y of [12, 24, 36]) m.frame(x,y,11,7,(x+y)%3===0?"brass":"steel");
    m.line([[25,28],[34,28],[45,28],[54,28],[65,28],[74,28]], "slate", 1.5);
  },
  (m: Inlay) => { // Tutorial study: ascending stages
    m.line([[14,42],[30,42],[30,33],[45,33],[45,24],[61,24],[61,15],[85,15]], "brass", 3.6);
    for (const [x,y] of [[14,45],[30,36],[45,27],[61,18]]) m.plate(x,y,13,3,"steel",0.109);
    m.line([[74,11],[85,15],[74,19]]);
  },
  (m: Inlay) => { // Article: a folded document and reading slats
    m.plate(22, 10, 53, 35);
    m.line([[22,45],[22,10],[63,10],[75,19],[75,45],[22,45]]);
    m.line([[63,10],[63,19],[75,19]], "brass");
    for (const [y,w] of [[23,26],[29,34],[35,20]]) m.line([[30,y],[30+w,y]], "steel", 1.7);
    m.contacts(84, 16, 1, 4); m.contacts(84, 23, 1, 4); m.contacts(84, 30, 1, 4);
  },
  (m: Inlay) => { // Developer interview: two interlocking voice channels
    m.line([[13,13],[58,13],[58,29],[30,29],[22,36],[22,29],[13,29],[13,13]], "steel", 3);
    m.line([[45,33],[45,39],[71,39],[79,45],[79,39],[87,39],[87,23],[64,23]], "brass", 3);
    m.line([[20,21],[27,21],[31,17],[37,25],[42,21],[51,21]], "slate");
  },
  (m: Inlay) => { // Code: a processor with two I/O banks
    m.plate(30,13,40,29,"slate",0.102); m.frame(31,14,38,27);
    for (const y of [15, 22, 29, 36]) {
      m.line([[15,y],[29,y]], "brass", 1.8); m.line([[71,y],[85,y]], "brass", 1.8);
    }
    m.line([[45,21],[39,27],[45,33]]); m.line([[55,21],[61,27],[55,33]]);
  },
  (m: Inlay) => { // Project index: dependency tree
    m.frame(41,8,18,8,"brass"); m.line([[50,16],[50,26],[21,26],[21,34]]);
    m.line([[50,34],[50,26],[79,26],[79,34]]);
    for (const x of [12, 41, 70]) m.frame(x,34,18,10);
  },
  (m: Inlay) => { // Learning roadmap: points on a route
    m.line([[14,36],[27,36],[37,20],[53,20],[63,35],[72,35],[86,13]], "brass", 3.2);
    for (const [x,y] of [[14,36],[37,20],[63,35],[86,13]]) m.rivet(x,y,3);
    m.plate(13,12,12,3); m.plate(71,43,15,3);
  },
  (m: Inlay) => { // Industry reporting: columns on a news sheet
    m.frame(16,10,68,33); m.plate(21,15,58,4,"brass",0.114);
    m.plate(22,24,14,13);
    for (const y of [24,30,36]) {
      m.plate(42,y,15,2,"steel",0.118); m.plate(63,y,15,2,"steel",0.118);
    }
  },
  (m: Inlay) => { // Game appreciation: scene framed in two depth planes
    m.frame(12,10,76,33); m.frame(18,15,64,23,"slate");
    m.line([[20,34],[38,17],[53,32],[64,24],[79,34]], "steel", 3);
    m.rivet(66,20,3); m.contacts(31, 47, 5);
  },
  (m: Inlay) => { // Portfolio: rail-mounted project plates
    m.line([[13,42],[87,42]], "brass", 4);
    for (const [x,y] of [[17,16],[41,11],[65,18]]) {
      m.plate(x,y,18,22,"slate",0.098); m.frame(x,y,18,22);
      m.plate(x+4,y+7,10,2,"brass",0.115);
    }
  },
  (m: Inlay) => { // Arcade: a low-profile control deck
    m.line([[13,35],[19,16],[32,11],[68,11],[81,16],[87,35],[78,42],[63,35],[37,35],[22,42],[13,35]], "steel", 3);
    m.line([[25,25],[41,25]], "brass", 4); m.line([[33,17],[33,33]], "brass", 4);
    for (const [x,y] of [[59,23],[67,17],[67,30],[75,23]]) m.rivet(x,y,2.7);
  },
  (m: Inlay) => { // Algorithm review: branching operations
    m.line([[12,26],[24,26],[38,13],[60,13],[73,26],[87,26]], "steel", 3);
    m.line([[24,26],[37,40],[61,40],[73,26]], "brass", 3);
    m.frame(45,20,11,12,"slate");
    for (const [x,y] of [[12,26],[24,26],[73,26],[87,26]]) m.rivet(x,y,2.6);
  },
  (m: Inlay) => { // Game algorithms: route through a level grid
    for (const [x,y,w,h] of [[15,10,12,6],[30,10,6,15],[61,18,23,7],[24,36,14,7],[50,32,13,12],[76,30,8,14]])
      m.plate(x,y,w,h);
    m.line([[17,36],[17,24],[24,24],[24,29],[46,29],[46,13],[59,13],[59,27],[70,27],[70,39]], "brass", 3);
    m.rivet(17,36,2.7); m.rivet(70,39,2.7);
  },
] as const;

const geometries = new Map<number, THREE.BufferGeometry>();
function inlayGeometry(index: number) {
  let geometry = geometries.get(index);
  if (!geometry) {
    const inlay = new Inlay();
    inlay.plate(8, 6, 84, 43, "bed", 0.043);
    inlay.line([[8,14],[8,6],[16,6]], "slate", 1.3);
    inlay.line([[84,49],[92,49],[92,41]], "slate", 1.3);
    for (const [x,y] of [[10,9],[90,9],[10,46],[90,46]]) inlay.rivet(x,y,1.2);
    motifs[index](inlay);
    geometry = inlay.build();
    geometries.set(index, geometry);
  }
  return geometry;
}

const reelSurfaces = new Set([
  "Optical_Edges", "Subsurface_Optics", "Optical_Film_Edge", "Amber_Optical_Inlay", "Optical_Film",
]);

export function makeCassetteInlay() {
  const mesh = new THREE.Mesh(inlayGeometry(0), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.48, metalness: 0.14,
  }));
  mesh.name = "Machined archive insert";
  mesh.userData.cassetteInlay = true;
  mesh.userData.assemblyPart = "optical-core";
  mesh.visible = false;
  return mesh;
}

export function setCassetteInlay(group: THREE.Group, kind?: string) {
  for (const child of group.children) {
    const mesh = child as THREE.Mesh;
    if (mesh.userData.cassetteInlay) {
      mesh.visible = Boolean(kind);
      mesh.userData.archiveEdition = kind;
      if (kind) mesh.geometry = inlayGeometry(editionIndex(kind));
    } else if (reelSurfaces.has(mesh.userData.surface)) {
      const part = mesh.userData.assemblyPart;
      if (!part || part === "optical-core" || part === "optical-lenses") mesh.visible = !kind;
    }
  }
}

export function inlayStats(group: THREE.Object3D) {
  const mesh = group.getObjectByName("Machined archive insert") as THREE.Mesh | undefined;
  return mesh?.visible ? { kind: mesh.userData.archiveEdition, vertices: mesh.geometry.attributes.position.count } : null;
}
