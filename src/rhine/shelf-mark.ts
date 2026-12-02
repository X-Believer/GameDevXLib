import * as THREE from "three";
import { shelfColors } from "./shelf-colors";

// The existing insert sits along the lid's top edge, clear of its printed
// label. Keep its left end and bevels; open it into a short colored spine
// only after the reader takes control of a particular cassette.
export function installShelfMark(mesh: THREE.Mesh, material: THREE.Material) {
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const box = mesh.geometry.boundingBox!;
  const bounds = new THREE.Vector4(box.min.x, box.min.y, box.max.x-box.min.x, box.max.y-box.min.y);
  const bars = { value: 0 };
  const ink = { value: new THREE.Color() };
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-shelf-mark";
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.uniforms.gdxShelfBounds = { value: bounds };
    shader.uniforms.gdxShelfBars = bars;
    shader.uniforms.gdxShelfInk = ink;
    shader.vertexShader = "uniform vec4 gdxShelfBounds; varying vec2 vShelf;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\nvShelf = (position.xy - gdxShelfBounds.xy) / gdxShelfBounds.zw;");
    shader.fragmentShader = "uniform float gdxShelfBars; uniform vec3 gdxShelfInk; varying vec2 vShelf;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      if (gdxShelfBars > 0.0) {
        float x = vShelf.x * 7.0;
        float edge = min(fwidth(x) * 0.6, 0.20);
        float slit = 1.0 - smoothstep(0.13 - edge, 0.13 + edge, abs(fract(x) - 0.55));
        slit *= step(x, gdxShelfBars) * smoothstep(0.28, 0.36, vShelf.y);
        vec3 printColor = mix(gdxShelfInk, vec3(0.012, 0.026, 0.034), slit);
        outgoingLight = mix(outgoingLight, printColor, 0.91 * (1.0 - rhineSubduedIndex));
      }
      #include <opaque_fragment>`);
  };
  mesh.userData.setShelf = (lane: number) => {
    mesh.userData.shelfLane = lane;
    bars.value = lane + 1;
    if (lane >= 0) ink.value.set(shelfColors[lane]);
    mesh.scale.x = lane >= 0 ? 5 : 1;
    mesh.position.x = box.min.x * (1 - mesh.scale.x);
    mesh.position.z = lane >= 0 ? 0.012 : 0;
  };
  // Cloning a returning file preserves its lane, and gives it independent ink.
  mesh.userData.setShelf(mesh.userData.shelfLane ?? -1);
}

export function setShelfMark(model: THREE.Group, lane: number) {
  model.children.find(child => child.userData.surface === "Index_Inlay")?.userData.setShelf(lane);
}
