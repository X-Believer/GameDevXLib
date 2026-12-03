// Source-video seconds. Film and audio keep their original cue positions so
// the original scan can cut directly to the first frame of the array.
export const scanCut = 22.76;
export const arrayCut = 26.92;
const omitted = arrayCut - scanCut;
const trimAt = scanCut - 5;

export function openingSourceTime(elapsed: number) {
  return elapsed < trimAt ? elapsed : elapsed + omitted;
}

export function crossesOpeningCut(previous: number, next: number) {
  return previous < scanCut && next >= arrayCut && next - previous - omitted <= 0.3;
}
