import { notePath, isEnglish } from './paths.js';
import { english } from './locale-dom.js';

// The native array displays five lanes. Each note owns one physical slot;
// its other subjects remain available through the library's faceted index.
const columns = ['开发者教程', 'GAS 面试', '演讲精读', 'GDC 年鉴', '项目与路线'];
const lanes = new Map([
  ['游戏鉴赏', columns[2]],
  ['行业报道', columns[0]],
  ['章节研读', columns[0]], ['Jam 作品分析',columns[2]], ['课程对读',columns[4]],
  ['教程导读', columns[0]], ['资料导读', columns[0]],
  ['教程精读', columns[0]], ['文章精读', columns[0]],
  ['开发者访谈', columns[0]],
  ['面试题', columns[1]], ['GDC 精读', columns[2]], ['GDC 笔记', columns[3]],
  ['源码走读', columns[4]], ['项目索引', columns[4]], ['学习路线', columns[4]],
]);

const englishKinds = {
  '游戏鉴赏': 'GAME APPRECIATION',
  '行业报道': 'INDUSTRY REPORT',
  '章节研读':'BOOK STUDY', 'Jam 作品分析':'JAM DESIGN', '课程对读':'COURSE STUDY',
  '教程导读': 'TUTORIAL GUIDE', '资料导读': 'REFERENCE GUIDE',
  '教程精读': 'TUTORIAL STUDY', '文章精读': 'DEVELOPER ESSAY',
  '开发者访谈': 'DEVELOPER INTERVIEW',
  '面试题': 'GAS INTERVIEW', 'GDC 精读': 'GDC TALK STUDY', 'GDC 笔记': 'GDC YEARBOOK',
  '源码走读': 'SOURCE STUDY', '项目索引': 'PROJECT DIRECTORY', '学习路线': 'STUDY ROUTES',
};

// Keep Chinese headings readable in the UTF-8 catalog. Browsers encode them on
// navigation. ASCII delimiters, including a literal percent sign, need escaping.
function fragment(slug) {
  return slug.replace(/[\x00-\x7F]+/g, encodeURIComponent);
}

function excerpt(text) {
  if (text.length <= 160) return text;
  const complete = text.slice(0, 160).match(/^.*[。！？](?:[”’」])?/u);
  return complete ? complete[0] : text.slice(0, 159) + '…';
}

export function createRhineCatalog(notes) {
  const display = isEnglish ? english : value => value;
  const visibleColumns = columns.map(display);
  const records = notes.map(note => {
    const category = lanes.get(note.kind);
    if (!category) throw new Error('Assign a terminal lane to note kind: ' + note.kind);
    const href = notePath(note.id);
    const passages = note.studyPassages.slice(0, 4).map((p, i) => ({
      text: excerpt(p.text),
      heading: p.heading,
      href: href + '#' + fragment(p.id),
      // Only the featured extract needs its paragraph-specific reference in the 3D catalog.
      ...(i === 0 && p.citation ? { citation: p.citation } : {}),
    }));
    return {
      id: note.id,
      title: note.title,
      en: [englishKinds[note.kind], note.year].filter(Boolean).join(' / '),
      kind: note.kind,
      ...(isEnglish ? {kindLabel:display(note.kind)} : {}),
      department: display(note.group),
      category: display(category),
      date: note.year || display('未标注年份'),
      lead: note.people.map(display).join(' / ') || display(note.editor || ''),
      clearance: display(note.status),
      abstract: note.subtitle,
      source: note.sources[0].url,
      sourceLabel: note.sources[0].label,
      href,
      keywords: note.keywords,
      headings: note.headings.map(h => ({ text: h.text, href: href + '#' + fragment(h.slug) })),
      passages,
    };
  });
  // Keep the introductory Portal study on the middle lane as earlier talks enter the catalog.
  const opening = records.find(record => record.id === 'gdc-2008-portal') ??
    records.find(record => record.category === visibleColumns[2]);
  const first = records.indexOf(opening);
  if (first > 0) records.unshift(...records.splice(first, 1));
  return {
    records, columns: visibleColumns, categories: visibleColumns,
    portfolioCount: notes.filter(note => note.categories.includes('portfolio')).length,
    appreciationCount: notes.filter(note => note.categories.includes('game-appreciation')).length,
  };
}
