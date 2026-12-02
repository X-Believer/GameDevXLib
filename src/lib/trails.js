import { byId } from './catalog.js';
import { notePath, sitePath } from './paths.js';

const definitions = [
  {
    id: 'movement',
    name: '玩法程序',
    question: '玩家按下输入以后，谁拥有这次移动？',
    steps: [
      ['thorson-moving-platforms', '先画出一个乘客和一个被平台推开的角色，手算它们各自应该移动的距离。'],
      ['fiedler-snapshot-interpolation', '在两份网络快照间插入一个显示时刻，标明服务器时间和画面时间。'],
      ['gdc-2017-overwatch', '回到多人游戏，解释本地先行动、服务器修正和远端呈现如何分工。'],
    ],
  },
  {
    id: 'level',
    name: '关卡设计',
    question: '怎么知道玩家真的读懂了这个空间？',
    steps: [
      ['design-blockout-playtest', '在两版中庭各改一处遮挡，记录玩家第一次看到目标的位置。'],
      ['england-the-door-problem', '给同一道门写下玩家、美术、程序和 QA 各自需要知道的规则。'],
      ['gdc-2013-mark-of-the-ninja', '把潜行游戏的一次失败拆成看见什么、预期什么、实际发生了什么。'],
    ],
  },
  {
    id: 'interview',
    name: '项目面试',
    question: '能否从一条玩家操作讲到可验证的代码？',
    steps: [
      ['gas-1', '先合上答案，给核心对象分工，画一次技能激活的调用顺序。'],
      ['gas-5', '加入 120 ms 延迟，标出本地反馈、服务器确认以及反馈出错后的恢复。'],
      ['gas-10', '带着前两个答案读代码，按影响排序并给改动写一条回归用例。'],
    ],
  },
  {
    id: 'performance',
    name: '性能排查',
    question: '同样是一帧卡顿，怎样查出时间花在哪里？',
    steps: [
      ['fiedler-fixed-timestep', '区分显示帧耗时与模拟步长。上一帧余下 4 ms，这一帧又经过 29 ms。按 10 ms 一步，算出能走几步，再标出当前物理位置和插值画面位置。'],
      ['looman-pso-first-draw', '区分运行时等待与离线缓存条目。Looman 捕获过一次 54.1 ms 的编译，本站将 321 项录制展开为 393 个稳定组合。各画一条冷、热缓存下的转身时间线，标出首次绘制是否在等编译。'],
      ['gdc-2021-alpha-point', '区分阴影通道与整帧 GPU 时间。Series X 的阴影从 6.3 降至约 3.0 ms。算出节省比例并写清分母，再用文内桌面捕获核对减少了几次绘制、整帧读数有多大波动。'],
    ],
  },
];

export const trails = definitions.map(trail => ({
  ...trail,
  href: sitePath('trails/#' + trail.id),
  steps: trail.steps.map(([id, prompt]) => {
    const note = byId.get(id);
    if (!note) throw new Error(`研读路线 ${trail.id} 找不到文章 ${id}`);
    return { id, prompt, title: note.title, href: notePath(id) + '?trail=' + trail.id };
  }),
}));

export function lessonsForNote(noteId) {
  const lessons = [];
  for (const trail of trails) {
    const index = trail.steps.findIndex(step => step.id === noteId);
    if (index >= 0) {
      lessons.push({
        trail,
        position: index + 1,
        previous: trail.steps[index - 1],
        next: trail.steps[index + 1],
      });
    }
  }
  return lessons;
}
