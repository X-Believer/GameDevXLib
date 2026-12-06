// The corner label and reading console share the same symbol for each format.
// The edition index also selects the machined insert inside the cassette.
const editions = [
  ["其他档案", "M4 5H11L13 8H21V19H4Z"],
  ["章节研读", "M3 5Q8 3 12 7Q16 3 21 5V18Q16 16 12 20Q8 16 3 18ZM12 7V20"],
  ["课程对读", "M3 5H16V15H3ZM8 19H21V9M8 8L12 10L8 12Z"],
  ["Jam 作品分析", "M12 2L22 12L12 22L2 12ZM8 12H12M10 10V14M15 10H16M16 14H17"],
  ["GDC 精读", "M3 4H21V16H3ZM9 7L15 10L9 13ZM12 16V21M8 21H16"],
  ["GDC 笔记", "M4 5H20V20H4ZM8 3V7M16 3V7M4 10H20M8 14H12M14 16H17"],
  ["面试题", "M3 4H21V15H11L6 20V15H3ZM9 8Q9 5 12 6Q16 7 13 10L12 11M12 13H12.1"],
  ["教程导读", "M4 18L10 4L16 17L10 15ZM16 7L21 6L20 11"],
  ["资料导读", "M4 4H10V11H4ZM14 4H20V11H14ZM4 15H10V21H4ZM14 15H20V21H14Z"],
  ["教程精读", "M3 18H9V13H14V8H21M17 4H21V9"],
  ["文章精读", "M5 3H17L20 6V21H5ZM8 8H14M8 12H17M8 16H14"],
  ["开发者访谈", "M2 4H15V12H9L6 15V12H2ZM10 16H15L18 20V16H22V9H18"],
  ["源码走读", "M8 6L3 12L8 18M16 6L21 12L16 18M14 4L10 20"],
  ["项目索引", "M9 3H15V8H9ZM12 8V12M5 16V12H19V16M2 16H8V21H2ZM16 16H22V21H16Z"],
  ["学习路线", "M4 5H9V10H4ZM15 15H20V20H15ZM9 7H17V15M4 17H9M7 15L9 17L7 19"],
  ["行业报道", "M3 5H18V18H3ZM18 8H21V20H6M6 8H11V12H6ZM13 8H15M13 11H15M6 15H15"],
  ["游戏鉴赏", "M4 5H20V15H4ZM8 19H16M12 15V19M7 12L11 8L14 11L17 8"],
  ["作品集", "M3 6H10L12 8H21V19H3ZM8 12H16M8 15H14"],
  ["小游戏", "M8 7H16Q20 7 21 12L22 16Q22 20 18 18L15 15H9L6 18Q2 20 2 16L3 12Q4 7 8 7ZM6 11H10M8 9V13M15 10H16M17 13H18"],
  ["算法题解", "M8 5L3 12L8 19M16 5L21 12L16 19M14 4L10 20"],
  ["游戏算法", "M4 4H9V9H4ZM15 15H20V20H15ZM9 6.5H17.5V15M6.5 9V17.5H15"],
] as const;

const indices = new Map<string, number>(editions.map(([name], i) => [name, i]));
export const editionIndex = (kind: string) => indices.get(kind) ?? 0;

export function editionPath(kind: string) {
  return editions[editionIndex(kind)][1];
}

export function drawEditionSeal(c: CanvasRenderingContext2D, kind: string) {
  const index = editionIndex(kind);
  c.save();
  c.fillStyle = "#ddc69c";
  c.fillRect(0, 0, 185, 440);
  c.strokeStyle = "#243038";
  c.translate(26, 123);
  c.scale(5.5, 5.5);
  c.lineWidth = 1.9;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.stroke(new Path2D(editions[index][1]));
  c.restore();

  c.fillStyle = "#243038";
  for (let bit = 0; bit < (index > 15 ? 5 : 4); bit++) {
    const height = index & (1 << bit) ? 40 : 13;
    c.fillRect(27 + bit * 34, 35, 22, height);
  }
  c.font = "bold 44px monospace";
  c.fillText("GDX", 29, 386);
}
