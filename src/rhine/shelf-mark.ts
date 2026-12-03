import * as THREE from "three";
import { editionInks } from "./cassette-editions";

const inks = editionInks.map(ink => new THREE.Color(ink));

/** The existing bevelled inlay carries four long/short print marks. The
 * selected mesh and the packed shelf cells use the same physical design. */
export function installShelfPrint(geometry: THREE.BufferGeometry, material: THREE.Material, instanced: boolean) {
  geometry.computeBoundingBox();
  const box = geometry.boundingBox!;
  const bounds = new THREE.Vector4(box.min.x, box.min.y, box.max.x - box.min.x, box.max.y - box.min.y);
  const edition = { value: 0 };
  const before = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-shelf-editions-" + instanced;
  material.onBeforeCompile = (shader, renderer) => {
    before.call(material, shader, renderer);
    shader.uniforms.gdxBounds = { value: bounds };
    shader.uniforms.gdxInks = { value: inks };
    if (!instanced) shader.uniforms.gdxEdition = edition;
    const qualifier = instanced ? "attribute" : "uniform";
    shader.vertexShader = `
      ${qualifier} float gdxEdition;
      uniform vec4 gdxBounds;
      uniform vec3 gdxInks[${inks.length}];
      varying vec3 vPrintPosition;
      varying vec3 vPrintInk;
    ` + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", `
      #include <begin_vertex>
      vPrintPosition = vec3((position.xy - gdxBounds.xy) / gdxBounds.zw, gdxEdition);
      vPrintInk = gdxInks[int(clamp(gdxEdition - 1.0, 0.0, ${inks.length - 1}.0))];
      ${instanced ? "if (gdxEdition > 0.5) { transformed.x = gdxBounds.x + (position.x - gdxBounds.x) * 3.8; transformed.z += 0.012; }" : ""}
    `);
    shader.fragmentShader = "varying vec3 vPrintPosition; varying vec3 vPrintInk;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <opaque_fragment>", `
      if (vPrintPosition.z > 0.5) {
        float x = clamp((vPrintPosition.x - .12) * 5.25, 0.0, 3.999);
        float bit = mod(floor((vPrintPosition.z - 1.0) / exp2(floor(x))), 2.0);
        float width = mix(.12, .32, bit);
        float edge = clamp(fwidth(x) * .55, .012, .12);
        float mark = 1.0 - smoothstep(width - edge, width + edge, abs(fract(x) - .5));
        vec3 printColor = mix(vPrintInk, ${instanced ? "vec3(.44, .40, .31)" : "vec3(.88, .82, .65)"}, mark);
        outgoingLight = mix(outgoingLight, printColor, .94 * (1.0 - rhineSubduedIndex));
      }
      #include <opaque_fragment>
    `);
  };
  return edition;
}

export function installShelfMark(mesh: THREE.Mesh, material: THREE.Material) {
  const edition = installShelfPrint(mesh.geometry, material, false);
  const box = mesh.geometry.boundingBox!;
  mesh.userData.setShelf = (index: number) => {
    mesh.userData.shelfEdition = index;
    edition.value = index + 1;
    mesh.scale.x = index >= 0 ? 5 : 1;
    mesh.position.x = box.min.x * (1 - mesh.scale.x);
    mesh.position.z = index >= 0 ? .012 : 0;
  };
  mesh.userData.setShelf(mesh.userData.shelfEdition ?? -1);
}

export function setShelfMark(model: THREE.Group, index: number) {
  model.children.find(child => child.userData.surface === "Index_Inlay")?.userData.setShelf(index);
}

