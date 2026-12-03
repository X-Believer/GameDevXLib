import { bootBrand, bootMarkContour, leadingChevron, trailingChevron } from "./brand";
import { bootLogoTrack } from "./boot-logo-tracks";

export const logoFirstFrame = 229;
export const logoLastFrame = 270;
const attribute = 'stroke="currentColor" stroke-linejoin="bevel" fill="none"';

function symbols(track: ReturnType<typeof bootLogoTrack>) {
  return {
    leading: `translate(${track.plusX} 70) rotate(${track.plusAngle}) scale(${track.symbolScale}) translate(-69 -70)`,
    trailing: `translate(${track.minusX} 70) scale(${track.symbolScale})`,
  };
}

const settled = bootLogoTrack(logoLastFrame);
const settledSymbols = symbols(settled);
export const archiveLogo = `<svg viewBox="0 0 310 185" aria-hidden="true" focusable="false">
  <path data-logo-contour d="${bootMarkContour}" ${attribute} pathLength="1" stroke-width="${settled.strokeWidth}" stroke-dasharray="${settled.length} ${1-settled.length}" stroke-dashoffset="${-settled.start}"/>
  <path data-logo-leading d="${leadingChevron}" ${attribute} stroke-width="8" transform="${settledSymbols.leading}"/>
  <path data-logo-trailing d="${trailingChevron(settled.minusWidth)}" ${attribute} stroke-width="8" transform="${settledSymbols.trailing}"/>
  <text x="20" y="174" fill="currentColor" font-size="16" font-weight="700" letter-spacing="15">${bootBrand.logoLetters}</text>
</svg>`;

export class ArchiveLogoMotion {
  private contour: SVGPathElement;
  private leading: SVGPathElement;
  private trailing: SVGPathElement;
  private letters: SVGTextElement;

  constructor(mark: SVGSVGElement) {
    this.contour = mark.querySelector("[data-logo-contour]")!;
    this.leading = mark.querySelector("[data-logo-leading]")!;
    this.trailing = mark.querySelector("[data-logo-trailing]")!;
    this.letters = mark.querySelector("text")!;
  }

  draw(frame: number) {
    const track = bootLogoTrack(frame);
    const { leading, trailing } = symbols(track);
    this.contour.setAttribute("stroke-dasharray", `${track.length} ${1-track.length}`);
    this.contour.setAttribute("stroke-dashoffset", String(-track.start));
    this.contour.setAttribute("stroke-width", String(track.strokeWidth));
    this.leading.setAttribute("transform", leading);
    this.trailing.setAttribute("d", trailingChevron(track.minusWidth));
    this.trailing.setAttribute("transform", trailing);
    const count = frame < 232 ? 0 : 1 + Math.floor((Math.floor(frame) - 232) * (bootBrand.logoLetters.length - 1) / 23);
    const letters = bootBrand.logoLetters.slice(0, count);
    if (this.letters.textContent !== letters) this.letters.textContent = letters;
    return track.offsetX;
  }
}
