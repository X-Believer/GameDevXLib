// GameDevXLib's continuous X contour is used by the printed cassette and the
// opening's moving stroke. Keep a single closed path for the dash timeline.
export const bootMarkContour =
  "M58 18H105L155 55L205 18H252L181 72L252 126H205L155 89L105 126H58L129 72Z";

export const bootBrand = {
  name: "GAMEDEVXLIB",
  owner: "SHUYANG XING",
  logoLetters: "GDX·ARCHIVE",
  powered: "POWERED BY GAMEDEVXLIB",
} as const;

const contour = `<path d="${bootMarkContour}" fill="none" stroke="currentColor" stroke-width="14" stroke-linejoin="bevel"/>`;
// Opening motion rotates the first chevron by -90 degrees about its optical centre.
export const leadingChevron = "M55 62L69 80L83 62";
export const trailingChevron = (width: number) =>
  `M${width / 2} -10L${-width / 2} 0L${width / 2} 10`;
const staticChevrons = '<path d="M64 56L83 70L64 84M250 57L225 70L250 83" fill="none" stroke="currentColor" stroke-width="8" stroke-linejoin="bevel"/>';
export const labelMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 145" color="#171713">${contour}${staticChevrons}</svg>`;
export const logo = `<svg viewBox="0 0 310 185" aria-label="GameDevXLib" role="img">${contour}${staticChevrons}<text x="156" y="174" text-anchor="middle" font-family="MiSans,Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="15">${bootBrand.logoLetters}</text></svg>`;

const letteringPositions = [1, 26, 53, 80, 109, 125, 155];
export const brandHeading =
  `<h1>${bootBrand.name}</h1><div>GAME DEVELOPMENT</div><p><span class="brand-analysis" role="img" aria-label="ARCHIVE">${[..."ARCHIVE"].map((letter, i) => `<span aria-hidden="true" style="left:${letteringPositions[i]}px">${letter}</span>`).join("")}</span> <b>OS</b></p>`;
