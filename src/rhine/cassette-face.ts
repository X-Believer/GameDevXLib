import * as THREE from "three";
import { editionPath } from "./cassette-editions";

export const cornerColor = "#ddc69c";

// The original inlay runs through the glass bevel. Draw the replacement once,
// just ahead of both the glass and the engraved edge, including on shelf cells.
export function cornerGeometry(source: THREE.BufferGeometry) {
  source.computeBoundingBox();
  const { min, max } = source.boundingBox!;
  const width = (max.x - min.x) * 4;
  const height = max.y - min.y;
  return new THREE.PlaneGeometry(width, height)
    .translate(min.x + width / 2, min.y + height / 2, max.z + 0.03);
}

export function newFaceCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1536;
  return canvas;
}

export function faceTexture(canvas: HTMLCanvasElement, renderer: THREE.WebGLRenderer) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return texture;
}

export function faceMaterial(texture: THREE.Texture) {
  return new THREE.MeshBasicMaterial({
    map: texture,
    toneMapped: false,
    alphaTest: 0.22,
  });
}

export function faceMesh(texture: THREE.Texture) {
  const face = new THREE.Mesh(new THREE.PlaneGeometry(4.86, 3.64), faceMaterial(texture));
  face.position.set(0, 1.82, 0.27);
  face.userData.archiveFace = true;
  return face;
}

export function paintFace(canvas: HTMLCanvasElement, kind: string | undefined, paintLabel: (c: CanvasRenderingContext2D) => void) {
  const c = canvas.getContext("2d")!;
  c.clearRect(0, 0, canvas.width, canvas.height);
  c.save();
  if (kind) {
    c.save();
    c.translate(1036, 837);
    const frame = new Path2D("M-123-239H123L226-136V136L123 239H-123L-226 136V-136Z");
    c.fillStyle = "#182328";
    c.fill(frame);
    c.lineWidth = 5;
    c.strokeStyle = cornerColor;
    c.stroke(frame);
    c.strokeStyle = "#677479";
    c.lineWidth = 2;
    c.scale(.92, .92);
    c.stroke(frame);
    c.scale(13,13);
    c.translate(-12,-12);
    c.strokeStyle = "#f2deb5";
    c.lineWidth = 1.35;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.stroke(new Path2D(editionPath(kind)));
    c.restore();
  }
  // Keep the provenance label in the original corner, away from the emblem.
  c.translate(242, 150);
  c.scale(.48, .48);
  paintLabel(c);
  c.restore();
}
