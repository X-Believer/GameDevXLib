import { z } from "astro:content";

export const categories = [
  { id: "algorithms", name: "算法回顾", icon: "code", description: "力扣热题 100、面试经典 150 与游戏开发算法。" },
  { id: "game-appreciation", name: "游戏鉴赏", icon: "pad", description: "按 TGA 提名年份阅读游戏设计分析。每篇对照报道与评论，用原创图解解释一个关键机制。" },
  { id: "portfolio", name: "作品集", icon: "pad", description: "Shuyang Xing 的游戏开发作品。" },
  { id: "industry", name: "行业报道", icon: "book", description: "对照新闻与开发团队的一手材料，分析游戏制作中的实际决策。" },
  { id: "books", name: "书籍研读", icon: "book", description: "按章节与版本研读游戏开发著作。" },
  { id: "jams", name: "Game Jam", icon: "pad", description: "从参赛规则、作品说明和评选结果分析设计。" },
  { id: "courses", name: "课程与提交", icon: "code", description: "对照课程字幕、逐课提交和本地 UE 实现。" },
  {
    id: "engine",
    name: "UE 开发",
    icon: "cube",
    description: "Gameplay Framework、GAS 与引擎实践。",
  },
  {
    id: "design",
    name: "游戏设计",
    icon: "pad",
    description: "关卡、战斗与玩家决策。",
  },
  {
    id: "gdc",
    name: "GDC 年鉴",
    icon: "mic",
    description: "大会演讲、开发者访谈与学习路线。",
  },
  {
    id: "source",
    name: "项目与源码",
    icon: "code",
    description: "沿着类、函数和调用链阅读项目。",
  },
  {
    id: "gas",
    name: "面试题库",
    icon: "layers",
    description: "基础概念、场景设计与项目追问。",
  },
  {
    id: "authors",
    name: "开发者与教程",
    icon: "book",
    description: "开发者博客、访谈、教程与参考手册。",
  },
];
const requiredText = z.string().trim().min(1);
const schema = z.object({
  title: requiredText,
  subtitle: requiredText,
  interviewScenario: requiredText.optional(),
  kind: requiredText,
  group: requiredText,
  categories: z.array(z.enum(categories.map((c) => c.id))).nonempty(),
  keywords: z
    .union([
      z.string(),
      z.array(z.string()).transform((words) => words.join(" ")),
    ])
    .default(""),
  status: requiredText,
  sourceAuthors: z.array(requiredText).default([]),
  speakers: z.array(requiredText).default([]),
  interviewees: z.array(requiredText).default([]),
  editor: requiredText.optional(),
  sources: z
    .array(
      z.object({
        label: requiredText,
        interview: z.object({ format: requiredText, guest: requiredText }).optional(),
        url: z
          .string()
          .url()
          .refine((s) => /^https?:\/\//.test(s)),
      }),
    )
    .nonempty(),
  year: z.coerce
    .string()
    .regex(/^(?:\d{4})?$/)
    .default(""),
  award: z.object({ name: requiredText, winner: z.boolean() }).optional(),
  related: z.array(requiredText).default([]),
});

const originalFiles = import.meta.glob("../../content/notes/*.md", { eager: true });
const englishFiles = import.meta.env.BASE_URL.replace(/\/$/,'').endsWith('/en')
  ? import.meta.glob("../../content/en-notes/*.md", { eager: true }) : null;
const files = englishFiles || originalFiles;
export const notes = Object.entries(files)
  .map(([path, file]) => {
    const original = englishFiles ? originalFiles[path.replace("/en-notes/", "/notes/")] : file;
    const parsed = schema.safeParse({
      ...file.frontmatter,
      // The editorial type, shelf, and filter query keys keep their stable identities.
      kind: original.frontmatter.kind, group: original.frontmatter.group, status: original.frontmatter.status,
    });
    if (!parsed.success) throw new Error(path + ": " + parsed.error.message);
    const id = path.split("/").pop().replace(/\.md$/, "");
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))
      throw new Error("Invalid article slug: " + id);
    const { sourceAuthors, speakers, interviewees } = parsed.data;
    const personKeys = {};
    for (const role of ['sourceAuthors', 'speakers', 'interviewees']) {
      for (const [index, displayName] of parsed.data[role].entries()) {
        personKeys[displayName] = original.frontmatter[role]?.[index] || displayName;
      }
    }
    return {
      ...parsed.data,
      personKeys,
      sourceHeadings: original.getHeadings().filter(h => h.depth === 2 || h.depth === 3),
      sourceRefs: original.frontmatter.sources,
      id,
      people: [...new Set([...sourceAuthors, ...speakers, ...interviewees])],
      studyPassages: file.frontmatter.studyPassages,
      headings: file
        .getHeadings()
        .filter((h) => h.depth === 2 || h.depth === 3),
      Content: file.Content,
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id, "en", { numeric: true }));

export const byId = new Map(notes.map((n) => [n.id, n]));
for (const note of notes) {
  for (const target of note.related) {
    if (!byId.has(target) || target === note.id)
      throw new Error(note.id + " has an invalid related article: " + target);
  }
}
export const totalIn = (id) =>
  notes.filter((n) => n.categories.includes(id)).length;
export const exampleQueries = englishFiles ? ["prediction", "Slay the Spire", "PlayerState"] : ["120ms 开火", "杀戮尖塔", "PlayerState"];
