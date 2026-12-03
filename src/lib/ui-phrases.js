import labels from './ui-english.json' with { type: 'json' };

const chinese = /[\u3400-\u9fff]/;
const exact = value => Object.hasOwn(labels, value) ? labels[value] : value;
const count = (n, one, many = one + 's') => n + ' ' + (Number(n) === 1 ? one : many);
const rules = [
  [/^预设：(.+) · 选择会保存在本站$/, (_,preset) => `Preset: ${exact(preset)} · Saved on this site`],
  [/^(上一题|下一题|原始访谈) · (.+)$/, (_,action,title) => `${exact(action)} · ${exact(title)}`],
  [/^点击切换(.+)$/, (_,label) => `Change ${exact(label)}`],
  [/^(超级性能模式已启用 · 画质设置暂被覆盖，关闭后恢复 · )?实际渲染 (\d+) × (\d+) · (SMAA|原始抗锯齿) · 纹理 (\d+)×( · 已达到缓冲上限)?$/, (_,override,w,h,aa,texture,limited) => `${override?'Ultra Performance overrides the quality settings while it is on. ':''}${w} × ${h} rendered · ${exact(aa)} · ${texture}× anisotropic filtering${limited?' · Buffer limit reached':''}`],
  [/^当前使用自定义动画（(.+)）。$/, (_,settings) => `Custom motion: ${settings.startsWith('启用 ')?settings.replace(/^启用 (\d+) 项$/, '$1 effects enabled'):settings.split('、').map(exact).join(', ')}.`],
  [/^余量 (\d+) 毫秒，插值权重 ([\d.]+)。上一物理位置 (\d+)，当前物理位置 (\d+)，画面位置 ([\d.]+)。$/,(_,r,a,prev,next,x)=>`${r} ms remain, weight ${a}. Physics moves from ${prev} to ${next}; rendered position ${x}.`],
  [/^在正文中读这一段，(.+)$/, (_,heading) => `Read this passage: ${exact(heading)}`],
  [/^([AB]) 城$/, (_,city) => `City ${city}`],
  [/^对照发生变化的 (\d+) 格$/, (_,n) => `Compare the ${n} tiles that change hands`],
  [/^(\d+) 篇$/, (_,n)=>count(n,'study','studies')],
  [/^全部资料[（(](\d+)[）)]$/, (_,n)=>`All studies (${n})`],
  [/^全部\s*(\d+)\s*篇(.*)$/, (_,n,tail)=>`All ${count(n,'study','studies')}${tail}`],
  [/^下方列出全部 (\d+) 篇标题。.*$/, (_,n)=>`Browse all ${n} titles below. Use Find in Page or explore by topic.`],
  [/^(.+)资料目录(?: · GameDevXLib)?$/, (_,s)=>`${exact(s)} library`],
  [/^(\d{4}) 年，(\d+) 场演讲精读，(\d+) 篇其他条目$/, (_,y,t,n)=>`${y}: ${count(t,'talk study','talk studies')}, ${count(n,'other entry','other entries')}`],
  [/^(.+)（(\d+) 场）$/, (_,s,n)=>`${exact(s)} (${count(n,'talk')})`],
  [/^原始资料（(\d+)）$/, (_,n)=>`Original sources (${n})`],
  [/^返回题单（(\d+) \/ (\d+)）$/, (_,n,total)=>`Back to questions (${n} / ${total})`],
  [/^(.+) · 第 (\d+) 课 \/ 共 (\d+) 课$/, (_,s,n,t)=>`${translatePhrase(s)} · Lesson ${n} of ${t}`],
  [/^本机记录 · (\d+) 题能独立讲清，(\d+) 题待复习$/, (_,a,b)=>`On this device: ${a} explained independently, ${b} to review`],
  [/^清除筛选，查看 (\d+) 篇匹配$/, (_,n)=>`Clear filters to see ${count(n,'match','matches')}`],
  [/^(?:“(.*)” · )?(\d+) 篇资料(?: · 全部资料中有 (\d+) 篇匹配)?( · 正文索引暂不可用，当前按标题与摘要匹配)?$/,(_,q,n,all,down)=>(q?`“${q}” · `:'')+count(n,'study','studies')+(all?` · ${count(all,'match','matches')} across the library`:'')+(down?' · Full-text search is unavailable. Showing title and summary matches.':'')],
  [/^(\d+) 条结果$/,(_,n)=>count(n,'result')],
  [/^第 (\d+) 段$/,(_,n)=>`Block ${n}`],
  [/^(复制代码|手动复制)，(.+)，第 (\d+) 段$/,(_,verb,language,n)=>`${exact(verb==='复制代码'?'复制代码':'手动复制，')} ${language}, block ${n}`],
  [/^([0-9]{2} \/ 10)\s+(.+)$/,(_,i,n)=>`${i}　${exact(n)}`],
  [/^第 (\d+) 帧结束，([A-D、]+) 亮着。(.+)$/,(_,i,lights,how)=>`Frame ${i}: ${lights.split('、').join(', ')} lit. ${how.startsWith('每盏')?'Each reads the previous frame.':'Updates run left to right, reading the new value from the previous light.'}`],
  [/^已检查到 ([A-C])：(\d+) 个点进入距离测试，找到 (\d+) 个近邻。(.*)$/,(_,p,test,n,more)=>`Through ${p}: ${count(test,'distance test')}, ${count(n,'neighbor')}. ${exact(more.trim())}`.trim()],
  [/^每步 (\d+) ms。经过 (\d+) ms，模拟推进 (\d+) ms，累计余量 (\d+) ms。(.+)$/,(_,step,elapsed,done,left,more)=>`${step} ms steps. Elapsed: ${elapsed} ms; simulated: ${done} ms; remainder: ${left} ms. ${exact(more)}`],
  [/^(起始|装备加成|卸下装备)：生命 (\d+) \/ (\d+)，占上限 ([\d.]+)%。(.+)$/,(_,event,h,cap,pct,more)=>`${exact(event)}: ${h} / ${cap} HP (${pct}%). ${exact(more)}`],
  [/^当前焦点在 (\d+) 号。在 (\d+) 列布局中，3 号下方是 (\d+) 号。$/,(_,id,cols,target)=>`Item ${id} has focus. In ${cols} columns, item ${target} sits below item 3.`],
  [/^当前焦点在 (\d+) 号。(.+)$/,(_,id,more)=>`Item ${id} has focus. ${exact(more)}`],
  [/^(初始缓存|父节点第[一二三]次移动|读取世界坐标)。(?:缓存为 (\d+)。|(旧缓存已标记失效，读取时才计算。))(?:两种策略都返回 (\d+)，本次累计重算 (\d+) 次。)?$/,(_,event,value,stale,last,n)=>`${exact(event)}. ${stale?exact(stale):`Cached value: ${value}.`}${last?` Both strategies return ${last}; ${count(n,'recalculation')}.`:''}`],
  [/^第 (\d+) 轮，预期得分 ([\d.]+) 比 ([\d.]+)，分差 ([\d.]+)。从第 (\d+) 轮起乙增派一人，此后分差持平。$/,(_,i,a,b,d,t)=>`Round ${i}: expected score ${a}–${b}, lead ${d}. B fields one more player from round ${t}; the gap holds steady.`],
  [/^第 (\d+) 轮，预期得分 ([\d.]+) 比 ([\d.]+)，分差 ([\d.]+)。(.+)$/,(_,i,a,b,d,more)=>`Round ${i}: expected score ${a}–${b}, lead ${d}. ${exact(more)}`],
  [/^(\d+) 步 \/ (留|弃) (\d+)$/,(_,n,op,ms)=>`${count(n,'step')} / ${exact(op)} ${ms}`],
  [/^起点 (\d+)\s*·\s*指令 ([+−-]?\d+)$/,(_,x,d)=>`Start ${x} · Input ${d}`],
  [/^棋子 x = (\d+)$/,(_,x)=>`Piece x = ${x}`],
  [/^背包 (\d+) 列\s*·\s*(.+)$/,(_,n,action)=>`${n} columns · ${exact(action)}`],
  [/^父坐标 (\d+)\s*\+\s*局部偏移 (\d+)$/,(_,x,dx)=>`Parent ${x} + offset ${dx}`],
  [/^缓存 (\d+)$/,(_,x)=>`Cache ${x}`],
  [/^重算 (\d+) 次$/,(_,n)=>count(n,'recalculation')],
  [/^世代 (\d+)$/,(_,n)=>`Loan ${n}`],
  [/^角色(甲|乙)$/,(_,who)=>`Actor ${exact(who)}`],
  [/^(\d+) (毫秒|ms)，余量 (\d+) 毫秒，插值权重 ([\d.]+)。上一物理位置 (\d+)，当前物理位置 (\d+)，画面位置 ([\d.]+)。$/,(_,t,u,r,a,prev,next,x)=>`${t} ms elapsed; ${r} ms remain, weight ${a}. Physics moves from ${prev} to ${next}; rendered position ${x}.`],
  [/^余量 (\d+) ms。满 (\d+) ms 推进一个物理步。$/,(_,r,s)=>`${r} ms remain. Every ${s} ms advances one physics step.`],
  [/^(.+) · GameDevXLib$/,(_,s)=>`${exact(s)} · GameDevXLib`],
  [/^(.+)，阅读实测小节$/,(_,s)=>`Read the test: ${exact(s)}`],
  [/^(.+)，下载实验工程 ZIP$/,(_,s)=>`Download UE test project: ${exact(s)}`],
  [/^(\d+) 格$/,(_,n)=>count(n,'tile')],
];

export function translatePhrase(text) {
  const value=text.trim();
  if (!value || !chinese.test(value)) return text;
  let translated=exact(value);
  if(translated===value) {
    const rule=rules.find(([rx])=>rx.test(value));
    if(rule) translated=value.replace(rule[0],rule[1]);
    else {
      // The SVG accessible name combines the scene name with its computed caption.
      const stop=value.indexOf('。');
      if(stop>0 && stop<value.length-1 && Object.hasOwn(labels,value.slice(0,stop))) {
        translated=exact(value.slice(0,stop))+'. '+translatePhrase(value.slice(stop+1));
      }
    }
  }
  return text.replace(value,()=>translated);
}
