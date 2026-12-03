import * as THREE from "three";
import { cornerColor } from "./cassette-face";

export function tintCorner(material: THREE.Material) {
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-solid-corner";
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.uniforms.gdxCornerColor = { value: new THREE.Color(cornerColor) };
    shader.fragmentShader = "uniform vec3 gdxCornerColor;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      outgoingLight = mix(gdxCornerColor, vec3(0.030, 0.042, 0.048), rhineSubduedIndex);
      #include <opaque_fragment>
    `);
  };
}
