import * as THREE from "three";
import { editionIndex } from "./cassette-editions";

export const reelSurfaces = new Set(["Optical_Edges", "Subsurface_Optics", "Optical_Film_Edge", "Amber_Optical_Inlay"]);

type ReelProfile = readonly [sides: number, facets: number, lobes: number, amplitude: number, slots: number, depth: number, offset: number];
const original: ReelProfile = [0, 0, 0, 0, 0, 0, 0];
// Same order as the edition seal. Both rings inherit the pattern. Their
// unequal size and opposed machining angles leave the spools recognizable.
const profiles: ReelProfile[] = [
  [0, 0, 0, 0, 12, .045, 0],     // uncategorized
  [8, .96, 0, 0, 8, .035, .39],  // book chapter
  [6, .96, 0, 0, 6, .040, .52],  // course
  [0, 0, 5, .085, 5, .045, .2],  // game jam
  [0, 0, 0, 0, 24, .055, 0],     // GDC talk
  [12, .95, 0, 0, 12, .055, .13], // GDC yearbook
  [0, 0, 3, .070, 3, .038, .1],  // interview questions
  [5, .76, 0, 0, 5, .039, .31],  // tutorial guide
  [4, .65, 0, 0, 4, .030, .78],  // reading guide
  [0, 0, 8, .038, 8, .059, .2],  // tutorial study
  [10, .92, 0, 0, 10, .035, 0],  // article study
  [0, 0, 2, .080, 2, .044, .35], // developer interview
  [0, 0, 10, .045, 10, .054, 0], // source reading
  [4, .82, 0, 0, 4, .04, 0],     // project index
  [0, 0, 4, .080, 4, .043, .2],  // learning trail
  [0, 0, 0, 0, 18, .060, .3],    // industry reporting
  [0, 0, 6, .054, 12, .048, .19], // game appreciation
  [8, .72, 0, 0, 16, .046, .25], // portfolio
  [0, 0, 8, .07, 4, .065, .21],  // mini games
  [6, .72, 0, 0, 12, .048, .26], // algorithm walkthrough
  [0, 0, 7, .05, 14, .054, .18], // game algorithm
];

function setProfile(mesh: THREE.Mesh, profile: ReelProfile) {
  const [, , , , slots, depth, offset] = profile;
  mesh.userData.reelShape.value.set(profile[0], profile[1], profile[2], profile[3]);
  mesh.userData.reelSlots.value.set(slots, depth, offset);
}

export function setCassetteReels(group: THREE.Group, kind?: string) {
  for (const child of group.children) {
    const mesh = child as THREE.Mesh;
    if (!mesh.userData.reelShape) continue;
    mesh.userData.reelEdition = kind;
    setProfile(mesh, kind ? profiles[editionIndex(kind)] : original);
  }
}

export function prepareCassetteReels(mesh: THREE.Mesh) {
  const kind = mesh.userData.reelEdition as string | undefined;
  mesh.userData.reelShape = { value: new THREE.Vector4() };
  mesh.userData.reelSlots = { value: new THREE.Vector3() };
  setProfile(mesh, kind ? profiles[editionIndex(kind)] : original);
}

const reelVertex = `
uniform vec4 gdxReelShape;
uniform vec3 gdxReelSlots;

vec3 shapeArchiveReel(vec3 point) {
  if (gdxReelSlots.x < 1.0) return point;
  // Both imported models share these optical axes in world-aligned card space.
  bool small = point.x > .535;
  vec2 center = small ? vec2(1.125, 2.455) : vec2(-.425, 1.8);
  vec2 delta = point.xy - center;
  float radius = length(delta) / (small ? .579 : .95);
  if (radius < .25 || radius >= 1.07) return point;
  float angle = atan(delta.y, delta.x) + gdxReelSlots.z * (small ? -1.0 : 1.0);
  float mask = smoothstep(.25, .40, radius) * (1.0-smoothstep(1.009, 1.07, radius));
  float halfFacet = 3.14159265 / max(3.0, gdxReelShape.x);
  float facetAngle = mod(angle+halfFacet, 2.0*halfFacet)-halfFacet;
  float polygon = cos(halfFacet) / cos(facetAngle);
  float scale = mix(1.0, polygon, gdxReelShape.y);
  scale += gdxReelShape.w * (cos(angle*gdxReelShape.z)-.20);
  float groove = 1.0 - smoothstep(.16, .55, abs(sin(angle*gdxReelSlots.x*.5)));
  float face = smoothstep(.46,.68,radius) * (1.0-smoothstep(.94,1.01,radius));
  return vec3(point.xy + delta * (scale-1.0) * mask, point.z - groove*gdxReelSlots.y*face);
}
`;

export function patchCassetteReels(shader: THREE.WebGLProgramParametersWithUniforms, mesh: THREE.Mesh) {
  shader.uniforms.gdxReelShape = mesh.userData.reelShape;
  shader.uniforms.gdxReelSlots = mesh.userData.reelSlots;
  shader.vertexShader = reelVertex + shader.vertexShader
    .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
      vec3 reelPoint = shapeArchiveReel(position);
      if (gdxReelSlots.x > 0.0 && distance(reelPoint, position) > .000001) {
        // Transform the normal by the inverse transpose of the local deformation.
        const float stepReel = .0006;
        vec3 u = (shapeArchiveReel(position + vec3(stepReel,0.,0.)) - reelPoint) / stepReel;
        vec3 v = (shapeArchiveReel(position + vec3(0.,stepReel,0.)) - reelPoint) / stepReel;
        const vec3 n = vec3(0.,0.,1.);
        objectNormal = normalize(cross(v,n)*objectNormal.x + cross(n,u)*objectNormal.y + cross(u,v)*objectNormal.z);
      }`)
    .replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed = reelPoint;");
}
