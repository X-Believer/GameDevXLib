import { notePath, sitePath, isEnglish } from './paths.js';
import { english } from './locale-dom.js';
import { arcadeCatalog } from './arcade-catalog.js';

// Keep the opening's original five lanes in order. The interactive array
// continues through the new shelves without changing existing article IDs.
const columns = ['开发者教程', 'GAS 面试', '演讲精读', 'GDC 年鉴', '项目与路线', '游戏鉴赏', '作品集', '小游戏', '算法回顾'];
const columnIds = ['tutorials', 'gas', 'talks', 'gdc', 'projects', 'game-appreciation', 'portfolio', 'arcade', 'algorithms'];
const lanes = new Map([
  ['算法题解', '算法回顾'], ['游戏算法', '算法回顾'],
  ['游戏鉴赏', '游戏鉴赏'],
  ['行业报道', columns[0]],
  ['章节研读', columns[0]], ['Jam 作品分析',columns[2]], ['课程对读',columns[4]],
  ['教程导读', columns[0]], ['资料导读', columns[0]],
  ['教程精读', columns[0]], ['文章精读', columns[0]],
  ['开发者访谈', columns[0]],
  ['面试题', columns[1]], ['GDC 精读', columns[2]], ['GDC 笔记', columns[3]],
  ['源码走读', columns[4]], ['项目索引', columns[4]], ['学习路线', columns[4]],
]);

const englishKinds = {
  '算法题解': 'ALGORITHM WALKTHROUGH', '游戏算法': 'GAME ALGORITHM',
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
  const locale = isEnglish ? 1 : 0;
  const visibleColumns = columns.map(name =>
    name === '小游戏' && isEnglish ? 'Mini games' : display(name));
  const hasPortfolio = notes.some(note => note.categories.includes('portfolio'));
  const records = notes.map(note => {
    const category = note.categories.includes('portfolio') ? '作品集' : lanes.get(note.kind);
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
  if (!hasPortfolio) {
    const href = sitePath('portfolio/');
    records.push({
      id: 'portfolio-overview', directory: true, href, title: display('作品集'),
      en: 'PORTFOLIO', kind: '作品集', kindLabel: display('作品集'),
      category: display('作品集'), department: 'Shuyang Xing', date: '', lead: 'Shuyang Xing',
      clearance: isEnglish ? 'Portfolio directory' : '作品目录',
      abstract: isEnglish ? 'Project studies and playable builds will appear on this shelf when they are published.' :
        '个人项目发布后，会在这列磁带中展示玩法、实现过程和试玩入口。',
      source: 'https://github.com/X-Believer', sourceLabel: 'GitHub',
      keywords: 'Shuyang Xing GitHub', headings: [], passages: [],
    });
  }
  const includeGames = import.meta.env.MODE !== 'wallpaper';
  if (includeGames) {
    const category = visibleColumns[columnIds.indexOf('arcade')];
    for (const game of arcadeCatalog) records.push({
      id: 'arcade-' + game.id, game: game.id, title: game.title[locale],
      en: 'ARCADE / ' + game.title[1], kind: '小游戏', kindLabel: category,
      category, department: game.variant[locale], date: '', lead: '',
      clearance: isEnglish ? 'Playable' : '可游玩', abstract: game.summary[locale],
      source: game.source, sourceLabel: isEnglish ? 'Original game or rules' : '原作或规则资料',
      keywords: game.title.join(' '), headings: [], passages: [],
    });
  }
  const shelves = columnIds.map((id, index) => ({id, name:visibleColumns[index]}))
    .filter(shelf => includeGames || shelf.id !== 'arcade');
  return { records, columns: shelves.map(shelf => shelf.name), columnIds: shelves.map(shelf => shelf.id) };
}
