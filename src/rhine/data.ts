export interface ArchiveRecord {
  id: string;
  title: string;
  en: string;
  department: string;
  category: string;
  date: string;
  lead: string;
  clearance: string;
  abstract: string;
  source: string;
  href: string;
  keywords: string;
  headings: { text: string; href: string }[];
  passages: { heading: string; text: string; href: string }[];
}

interface Catalog {
  records: ArchiveRecord[];
  categories: string[];
  columns: string[];
}

const element = document.getElementById("gdx-rhine-records");
if (!element?.textContent) throw new Error("Missing archive catalog.");
const content: Catalog = JSON.parse(element.textContent);
export const records = content.records;
export const categories = ["全部档案", ...content.categories];
export const archiveColumns = content.columns;

// Raycasts and navigation both call columnFiles. Build its lookup once.
const lanes = archiveColumns.map(column =>
  records.flatMap((record, index) => record.category === column ? [index] : [])
);
if (lanes.length !== 5 || lanes.some(files => files.length === 0))
  throw new Error("The five archive lanes must each contain a record.");

export function columnFiles(lane: number) {
  return lanes[lane];
}
// Keep logical identity separate from the finite 32-row instancing pool.
// Long collections may reuse a mesh slot but never share a record index.
const locations = new Map<number, {lane: number; row: number; slot: number}>();
lanes.forEach((files, lane) => files.forEach((index, offset) => {
  const row = 12 + offset;
  locations.set(index, { lane, row, slot: lane * 32 + (row % 32) });
}));
export function fileLocation(index: number) {
  return locations.get(index)!;
}
