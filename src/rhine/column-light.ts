import type { Material, Vector3 } from "three";

// Print on the existing lid and edge of each cassette. Their shared instance
// translations identify the physical shelf even when the endless array wraps.
export function installColumnLight(material: Material, focus: Vector3) {
  const previous = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-column-light";
  material.onBeforeCompile = (shader, renderer) => {
    previous.call(material, shader, renderer);
    shader.uniforms.gdxColumnFocus = { value: focus };
    shader.vertexShader = "uniform vec3 gdxColumnFocus; varying vec3 vColumnLight;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      vec2 offset = abs(instanceMatrix[3].xz - gdxColumnFocus.xy);
      float onShelf = 1.0 - step(0.1, offset.x);
      float nearReader = 1.0 - smoothstep(0.6, 8.0, offset.y);
      vColumnLight = vec3(gdxColumnFocus.z * onShelf * mix(0.56, 1.0, nearReader), position.x, position.y);
    `);
    shader.fragmentShader = "varying vec3 vColumnLight;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      if (vColumnLight.x > 0.0) {
        float luminance = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
        vec3 enamel = luminance * vec3(0.10, 0.78, 1.68) + vec3(0.002, 0.012, 0.034);
        float edge = max(fwidth(vColumnLight.y), 0.008);
        float band = 1.0 - smoothstep(0.075 - edge, 0.075 + edge, abs(vColumnLight.y + 1.35));
        band *= smoothstep(3.36, 3.48, vColumnLight.z);
        vec3 rule = luminance * vec3(0.22, 0.84, 1.2) + vec3(0.028, 0.22, 0.36);
        outgoingLight = mix(outgoingLight, mix(enamel, rule, band), vColumnLight.x * mix(0.46, 0.96, vRhineTheme));
      }
      #include <opaque_fragment>
    `);
  };
}
