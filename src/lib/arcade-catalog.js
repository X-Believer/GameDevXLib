export const arcadeCatalog = [
  {
    id:'maze', mark:'maze', title:['迷宫取样','Maze Sampling'],
    summary:['绕过巡检器，把样本带回出口。','Collect samples and reach the exit past the patrols.'],
    keys:['方向键或 WASD 移动。巡检器会在你移动时前进一步。','Move with the arrows or WASD. Each move advances the patrols.'],
    actions:['left','up','down','right'],
  },
  {
    id:'runner', mark:'rail', title:['信号跑酷','Signal Runner'],
    summary:['在三条传输带之间换轨，躲过断点。','Change between three data lanes and dodge interruptions.'],
    keys:['↑ / ↓ 换轨，空格短跳。跑得越久，传输带越快。','Up / down changes lane. Space hops. The lanes speed up over time.'],
    actions:['up','down','action'],
    action:['短跳','Hop'],
  },
  {
    id:'defense', mark:'pulse', title:['中继防御','Relay Defense'],
    summary:['守住中继的五个通道，拦截干扰源。','Intercept jammers across the relay’s five channels.'],
    keys:['← / → 切换通道，空格发射脉冲。拦截 18 个干扰源。','Left / right changes channel. Space sends a pulse. Intercept 18 jammers.'],
    actions:['left','action','right'],
    action:['发射','Pulse'],
  },
  {
    id:'stack', mark:'stack', title:['堆栈修复','Stack Repair'],
    summary:['让同色模块连成一条线，修复数据。','Line up matching modules to repair data.'],
    keys:['← / → 平移，↑ 旋转，↓ 下移，空格落到底。横排或竖排至少三块同色即合成。','Left / right moves, up rotates, down lowers and Space drops. Align three or more of one color in a row or column.'],
    actions:['left','up','down','right','action'],
    up:['旋转','Rotate'],
    action:['落到底','Drop'],
  },
  {
    id:'cards', mark:'cards', title:['档案配对','Archive Pairs'],
    summary:['翻开封签，找齐六组相同的档案。','Flip the labels and match six pairs.'],
    keys:['每次翻两张。相同的封签会保留，其他封签会盖回。','Turn two cards at a time. Matching labels stay open.'],
  },
];
