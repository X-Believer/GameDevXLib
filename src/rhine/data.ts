export interface ArchiveRecord {
  id: string;
  title: string;
  en: string;
  kind: string;
  kindLabel?: string;
  department: string;
  category: string;
  date: string;
  lead: string;
  clearance: string;
  abstract: string;
  source: string;
  sourceLabel?: string;
  href: string;
  keywords: string;
  headings: { text: string; href: string }[];
  passages: { heading: string; text: string; href: string; citation?: { label: string; href: string } }[];
}

interface Catalog {
  records: ArchiveRecord[];
  categories: string[];
  columns: string[];
  portfolioCount: number;
  appreciationCount: number;
}

export let records: ArchiveRecord[] = [];
export let categories: string[] = [];
export let archiveColumns: string[] = [];
export let portfolioCount = 0;
export let appreciationCount = 0;
let lanes: number[][] = [];
const locations = new Map<number, {lane: number; row: number; slot: number}>();
let pending: Promise<void> | undefined;
let retry = false;

function install(content: Catalog) {
  if (!Array.isArray(content?.records) || !Array.isArray(content.categories) ||
      !Array.isArray(content.columns) || content.columns.length !== 5)
    throw new Error("Invalid archive catalog.");
  const byLane = content.columns.map(() => [] as number[]);
  content.records.forEach((record, index) => {
    const lane = content.columns.indexOf(record?.category);
    if (lane < 0 || typeof record.id !== "string" || typeof record.title !== "string" ||
        !Array.isArray(record.headings) || !Array.isArray(record.passages))
      throw new Error("Invalid archive record.");
    byLane[lane].push(index);
  });
  if (byLane.some(files => !files.length)) throw new Error("An archive lane is empty.");

  byLane.forEach((files, lane) => files.forEach((index, offset) => {
    const row = 12 + offset;
    locations.set(index, { lane, row, slot: lane * 32 + (row % 32) });
  }));
  records = content.records;
  categories = ["全部档案", ...content.categories, ...(content.appreciationCount ? ["游戏鉴赏"] : [])];
  archiveColumns = content.columns;
  portfolioCount = content.portfolioCount ?? 0;
  appreciationCount = content.appreciationCount ?? 0;
  lanes = byLane;
}

export function loadArchiveCatalog(url: string) {
  pending ??= fetch(url, { cache: retry ? "reload" : "default" }).then(async response => {
    if (!response.ok) throw new Error("Archive catalog HTTP " + response.status);
    install(await response.json());
  }).catch(error => {
    pending = undefined;
    retry = true;
    throw error;
  });
  return pending;
}

export function columnFiles(lane: number) {
  return lanes[lane];
}

export function fileLocation(index: number) {
  return locations.get(index)!;
}
