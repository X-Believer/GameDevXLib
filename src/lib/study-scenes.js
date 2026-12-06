import { ink,amber,dim,dark,blue,fmt,line,label,rect,dot,path,gridFloor,moving } from './study-drawing.js';
import { additionalExperiments } from './study-mechanisms.js';

function neighbors(mode, frame, t) {
  const points = [[9.6,3],[10.35,3.25],[11.4,2.6]];
  const [x,y] = points[0], radius=1;
  const project=([px,py])=>[210+(px-10)*76,116-(py-3)*76];
  const found=[], inspected=[];
  for (let k=1;k<=frame;k++) {
    const [px,py]=points[k];
    if (!mode && Math.floor(px/10)!==Math.floor(x/10)) continue;
    inspected.push(k);
    if (Math.hypot(px-x,py-y)<=radius) found.push(k);
  }
  let art=gridFloor(43,34,444,147,38)+line(210,34,210,181,blue,false,2)+label(204,24,t('格界 x = 10','Edge x = 10'),blue);
  const [ox,oy]=project(points[0]);
  art+=`<circle cx="${ox}" cy="${oy}" r="76" fill="#d1ab6911" stroke="${amber}" stroke-dasharray="4 5"/>`;
  points.forEach((p,i)=>{
    const [cx,cy]=project(p);
    if(inspected.includes(i)) art+=line(ox,oy,cx,cy,found.includes(i)?amber:dim,true);
    art+=dot(cx,cy,6,i===0||found.includes(i)?amber:ink)+label(cx+12,cy-10,['A','B','C'][i],ink,'start');
  });
  art+=label(72,204,t('查询半径 1','Radius 1'),amber,'start')+label(469,204,t('格宽 10','Cell width 10'),ink,'end');
  const detail=found.length?t(' B 虽然在邻格，距 A 只有 0.79。',' B is in the adjacent cell, only 0.79 from A.')
    :!mode?t(' B 在另一格，候选阶段便被略过。',' B was skipped because it is in another cell.'):'';
  const text=frame===0?t('以 A 为圆心，距离不超过 1 的点算作近邻。','Points within distance 1 of A count as neighbors.')
    :t(`查到 ${'ABC'[frame]} 时，测试了 ${inspected.length} 个点，找到 ${found.length} 个近邻。`,
      `Through ${'ABC'[frame]}, tested ${inspected.length} points and found ${found.length} neighbors.`)+detail;
  return {art,text};
}

function relay(mode,frame,t) {
  const cells=[1,0,0,0]; let previous=cells.slice();
  for(let tick=0;tick<frame;tick++) {
    previous=cells.slice();
    const read=mode ? previous : cells;
    for(let i=1;i<cells.length;i++) cells[i]=read[i-1];
  }
  let art=label(23,64,t('帧前','Before'),ink,'start')+label(23,152,t('帧后','After'),amber,'start');
  [previous,cells].forEach((row,r)=>row.forEach((v,i)=>{
    const x=135+94*i,y=56+88*r;
    if(i<3) art+=line(x+19,y,x+75,y,dim,true);
    art+=dot(x,y,18,v?amber:dim,v?'#a57a42':dark)+dot(x,y,7,v?'#fff1be':dim,v?'#ffdfa2':dark);
    if(r===0) art+=label(x,22,'ABCD'[i]);
    if(r===1 && i && frame && v!==previous[i]) art+=line(x+1,y-32,x+1,y-24,amber);
  }));
  const names='ABCD'.slice(0,cells.reduce((a,b)=>a+b,0)).split('');
  return {art,text:t(`第 ${frame} 帧结束，${names.join('、')} 亮着。${mode?'每盏灯只读帧开始时的邻灯状态。':'从左向右更新，后一盏可以读到前一盏刚写入的结果。'}`,
    `After frame ${frame}, ${names.join(', ')} lit. ${mode?'Each lamp reads its neighbor as it was at the start.':'Updating left to right lets a neighbor read the value just written.'}`)};
}

function fixedStep(mode,frame,t) {
  const elapsed=[6,17,15];let remainder=0,totalTicks=0,real=0,art='';
  const names=[t('第一帧','Frame 1'),t('第二帧','Frame 2'),t('第三帧','Frame 3')];
  for(let i=0;i<3;i++) {
    const active=i<frame, y=38+i*55;
    let available=elapsed[i]+remainder,ticks=Math.floor(available/10),left=available%10;
    if(active){real+=elapsed[i];totalTicks+=ticks;remainder=mode?left:0;}
    art+=label(32,y+20,names[i],active?ink:dim,'start');
    art+=rect(118,y,253,24,'#14232c',dim);
    if(active){
      art+=rect(118,y,ticks*100,24,'#49717c',blue);
      if(left) art+=rect(118+ticks*100,y,left*10,24,mode?'#a1804b':'#4d4740',amber);
    }
    for(const x of [218,318])art+=line(x,y,x,y+24,ink,true);
    art+=label(515,y+20,active?t(`${ticks} 步 / ${mode?'留':'弃'} ${left}`,`${ticks} / ${mode?'keep':'drop'} ${left}`):`+${elapsed[i]} ms`,active?amber:dim,'end');
  }
  return {art,text:t(`每步 10 ms。经过 ${real} ms，模拟推进 ${totalTicks*10} ms，累计余量 ${remainder} ms。${mode?'余量留给下一帧。':'帧尾不足一步的部分被丢弃。'}`,
    `Each step is 10 ms. After ${real} ms, simulation time is ${totalTicks*10} ms, with ${remainder} ms carried over. ${mode?'Keep the remainder for the next frame.':'Discard the remainder each frame.'}`)};
}

function command(mode,frame,t) {
  const start=2, request=3, wall=5;
  const end=Math.min(start+request,wall-1);
  const pos=[start,end,mode?start:end-request][frame];
  // A board square spans one world unit. Projecting its four corners keeps the
  // obstacle, the recorded path, and the moving pawn in the same coordinates.
  const screen=(x,y,z=0)=>[67+57*x-22*y,140-4*x-36*y-z];
  function face(corners,color,edge=dim) {
    const pts=corners.map(v=>screen(...v));
    return path([...pts,pts[0]],edge,1.4,color);
  }
  const ellipse=(x,y,rx,ry,color,fill)=>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${color}" fill="${fill}" stroke-width="1.5"/>`;
  let art='';
  for(let i=0;i<7;i++) {
    art+=face([[i,0],[i+1,0],[i+1,1],[i,1]],i%2?'#253a45':'#1e313b');
    art+=face([[i,0],[i+1,0],[i+1,0,-7],[i,0,-7]],'#344650');
    const [x,y]=screen(i+.5,-.65);
    art+=label(x,y,i,i===pos?amber:ink);
  }
  art+=face([[5.12,.08],[5.78,.08],[5.78,.08,45],[5.12,.08,45]],'#3a5666',ink);
  art+=face([[5.12,.08],[5.12,.88],[5.12,.88,45],[5.12,.08,45]],'#57737e',ink);
  art+=face([[5.12,.08,45],[5.12,.88,45],[5.78,.88,45],[5.78,.08,45]],'#94a8ab',ink);
  const [wx,wy]=screen(5.45,.5,45);
  art+=path([[wx,wy],[wx+24,wy-20],[wx+46,wy-20]],ink,1)+label(wx+50,wy-15,t('墙','Wall'),ink,'start');
  const [x,y]=screen(pos+.5,.5);
  if(frame>0){
    const [sx,sy]=screen((frame===1?start:end)+.5,.5);
    art+=line(sx,sy,x,y,amber,true,2)+ellipse(sx,sy,15,6,dim,'none');
  }
  art+=moving('chess',x,y,ellipse(0,4,20,7,'#16252d','#101d25')
    +rect(-16,-7,32,7,'#967347',amber)+ellipse(0,0,16,6,amber,'#957247')
    +ellipse(0,-7,16,6,amber,'#e9c88d')+dot(0,-8,2,'#514330','#514330'));
  art+=label(44,202,t(`起点 ${start}  ·  指令 +${request}`,`Start ${start}  ·  command +${request}`),ink,'start')
    +label(490,202,t(`棋子 x = ${pos}`,`Piece x = ${pos}`),amber,'end');
  const text=[t('棋子在 2，收到右移 3 格的命令。','The piece at 2 receives a command to move three cells right.'),
    t('墙挡住第 5 格，棋子实际从 2 走到 4。','A wall blocks cell 5, so the piece goes from 2 to 4.'),
    mode?t('撤销读取移动前的坐标，棋子准确回到 2。','Restoring the stored position returns the piece to 2.')
      :t('把指令长度倒扣：4 − 3 = 1。实际只移动了两格，棋子退过了起点。','Subtracting the requested move gives 4 − 3 = 1. The actual move was only two cells.')][frame];
  return {art,text};
}

function health(mode,frame,t) {
  const cap=[100,150,100][frame], current=mode?40*cap/100:40;
  const x=57, scale=2.7, y=108;
  let art=label(x,36,t('装备变更前','Before changing gear'),ink,'start')+rect(x,48,100*scale,21)+rect(x,48,40*scale,21,'#547884',blue);
  art+=label(x,96,t('当前状态','Current health'),amber,'start')+rect(x,y,cap*scale,36)+rect(x,y,current*scale,36,'#96794f',amber);
  for(let val=0;val<=150;val+=10) art+=line(x+val*scale,150,x+val*scale,val%50===0?161:156,dim);
  for(let val=0;val<=150;val+=50) art+=label(x+val*scale,185,val);
  art+=label(470,64,'40/100',ink,'end');
  const phase=[t('起始','Start'),t('装备加成','Gear on'),t('卸下装备','Gear off')][frame];
  return {art,text:t(`${phase}：生命 ${current} / ${cap}，占上限 ${fmt(100*current/cap)}%。${mode?'上限变化时，当前值按原百分比换算。':'上限变化时，当前值维持原来的点数。'}`,
    `${phase}: ${current} / ${cap} health (${fmt(100*current/cap)}%). ${mode?'Rescale current health to keep the same percentage.':'Keep the number of health points fixed.'}`)};
}

function focus(mode,frame,t) {
  const cols=mode?2:4, id=[3,Math.min(3+cols,7),Math.min(3+cols,7)-cols][frame];
  let art='';
  const w=mode?145:90,h=29,gap=10, start=(530-cols*(w+gap)+gap)/2;
  for(let i=0;i<7;i++){
    const x=start+(i%cols)*(w+gap),y=26+Math.floor(i/cols)*(h+gap);
    art+=rect(x,y,w,h,i+1===id?'#665439':dark,i+1===id?amber:dim)+label(x+w/2,y+21,i+1,i+1===id?amber:ink);
  }
  const action=[t('起始焦点','Start'),t('向下 ↓','Down ↓'),t('向上 ↑','Up ↑')][frame];
  art+=label(265,203,t(`背包 ${cols} 列  ·  ${action}`,`${cols} columns  ·  ${action}`),blue);
  return {art,text:t(`当前焦点在 ${id} 号。`,`Focus is on item ${id}. `)+[
    t('从 3 号物品出发，比较同一个方向键的落点。','Start from item 3 and compare where the same direction lands.'),
    t(`在 ${cols} 列布局中，3 号下方是 ${id} 号。`,`In a ${cols}-column grid, item ${id} is below item 3.`),
    t('沿同一列返回，焦点重新落在 3 号。','Move up in the same column to return to item 3.')][frame]};
}

function dirty(mode,frame,t) {
  const parent=[0,12,15,20,20][frame],local=4;
  const lastRead=frame===4, invalid=mode && frame>0 && !lastRead;
  const recomputes=mode?Number(lastRead):Math.min(frame,3);
  const cached=invalid?4:parent+local;
  const px=v=>80+v*15;
  let art=line(44,148,488,148,dim,false,2);
  for(let v=0;v<=25;v++) art+=line(px(v),148,px(v),v%5===0?159:153,dim);
  for(let v=0;v<=25;v+=5) art+=label(px(v),182,v);
  const axle=px(parent), sign=px(parent+local),mark=px(cached);
  // The attached sign moves in world space even while the cached result is stale.
  const wheels=[-15,15].map(dx=>dot(dx,135,9,ink,'#263944')+dot(dx,135,3,blue)).join('');
  art+=moving('parent',axle,0,line(0,117,sign-axle,94,ink,false,3)+rect(-24,106,48,25,'#4c6b76',blue)
    +wheels+line(sign-axle,70,sign-axle,128,ink,false,3)+rect(sign-axle-18,61,36,22,'#7c694b',amber)
    +label(0,90,t('父','Parent'),blue)+label(sign-axle,49,t('挂件','Child'),ink));
  art+=line(mark,147,mark,158,amber,false,3)+path([[mark-5,143],[mark+5,143],[mark,149],[mark-5,143]],amber,1,amber);
  art+=label(32,23,t(`父坐标 ${parent}  +  局部偏移 ${local}`,`Parent ${parent}  +  local ${local}`),ink,'start')
    +label(492,23,t(`缓存 ${cached}`,`Cache ${cached}`),amber,'end')
    +label(32,208,t(`重算 ${recomputes} 次`,`Recomputes ${recomputes}`),ink,'start')
    +label(492,208,invalid?t('旧缓存待刷新','Cache stale'):t('世界坐标已同步','World position synced'),invalid?amber:blue,'end');
  const phase=frame===0?t('初始缓存','Initial cache'):lastRead?t('读取世界坐标','Read world position'):t(`父节点第 ${frame} 次移动`,`Parent movement ${frame}`);
  return {art,text:t(`${phase}。`,`${phase}. `)+(invalid?t('旧缓存已标记失效，读取时才计算。','The cache is stale and will be recomputed on read.')
    :t(`缓存为 ${cached}。`,`The cache is ${cached}. `))+(lastRead?t(`两种策略都返回 24，本次累计重算 ${recomputes} 次。`,`Both policies return 24. This one performed ${recomputes} recalculations.`):'')};
}

function pool(mode,frame,t) {
  const generation=frame<2?8:9, oldCallback=8;
  const accepted=frame===3 && (!mode || oldCallback===generation);
  const visible=(frame===0 || frame>=2) && !accepted;
  const owner=frame<2?t('角色甲','Player A'):t('角色乙','Player B');
  let art=label(111,37,t('借出记录','Checkouts'),ink)+label(385,37,t('浮字槽位 0','Popup slot 0'),blue);
  art+=rect(36,57,155,40,'#253946',dim)+label(114,83,t('甲 / 编号 8','A / token 8'),ink);
  art+=rect(36,113,155,40,frame>=2?'#4c4636':dark,frame>=2?amber:dim)+label(114,139,t('乙 / 编号 9','B / token 9'),frame>=2?amber:dim);
  art+=line(202,frame<2?78:133,302,100,amber,true)+rect(309,58,152,81,visible?'#344c56':dark,visible?blue:dim);
  art+=label(385,92,visible?owner:t('已隐藏','Hidden'),visible?amber:ink)+label(385,123,t(`世代 ${generation}`,`Token ${generation}`),ink);
  const text=[
    t('甲借出 0 号槽，预约稍后隐藏这次浮字。','A checks out slot 0 and schedules a callback to hide the popup.'),
    t('甲的浮字先行归还，槽位暂时空闲。','A returns the popup early. The slot is now free.'),
    t('乙借到同一槽位，新的借出编号是 9。','B reuses the slot and gets token 9.'),
    accepted?t('甲的旧回调按槽位隐藏，乙还在显示的浮字被提前关掉。','A’s old callback hides the slot, cutting off B’s popup.')
      :t('回调携带编号 8，当前是 9。旧回调被忽略，乙的浮字继续显示。','The callback carries token 8. The current token is 9, so B’s popup remains visible.')][frame];
  return {art,text};
}

function feedback(mode,frame,t) {
  let a=0,b=0, firstBoost=0;
  const diffs=[0], round=[0,4,8,12][frame];
  for(let r=1;r<=round;r++){
    const boost=mode && a-b>=30; // Tenths of a point avoid threshold rounding.
    if(boost&&!firstBoost)firstBoost=r;
    a+=12;b+=boost?12:8;diffs.push((a-b)/10);
  }
  const px=r=>64+r*32, py=v=>162-v*23;
  let art=gridFloor(64,47,384,115,32)+label(65,33,t('甲领先的分数','Team A’s lead'),ink,'start');
  for(const r of [0,4,8,12]) art+=label(px(r),188,r);
  art+=label(487,186,t('轮','Round'),ink)+line(64,py(3),448,py(3),amber,true)+label(483,py(3)+5,t('3 分','3 pts'),amber);
  art+=path(diffs.map((v,i)=>[px(i),py(v)]),blue,3)+moving('lead',px(round),py((a-b)/10),dot(0,0,6,amber));
  const detail=firstBoost?t(`从第 ${firstBoost} 轮起乙增派一人，此后分差持平。`,`B adds a player in round ${firstBoost}, freezing the lead.`)
    :mode?t('乙落后至少 3 分时，下一轮增派一人。','B adds a player on the next round if it trails by at least 3.')
      :t('双方始终各两人，甲每轮多得 0.4 分。','With two players per side, A gains 0.4 per round.');
  return {art,text:t(`第 ${round} 轮，预期得分 ${fmt(a/10)} 比 ${fmt(b/10)}，分差 ${fmt((a-b)/10)}。`,
    `Round ${round}: expected score ${fmt(a/10)} to ${fmt(b/10)}; lead ${fmt((a-b)/10)}. `)+detail};
}

export const experiments = [
  {id:'sweep',name:['薄墙碰撞','Thin-wall collision']},
  {id:'neighbors',name:['空间近邻','Spatial neighbors'],title:['隔着格线，还是邻居吗？','Can neighbors be in different cells?'],subject:['空间分区','Spatial partitioning'],slug:'pattern-spatial-partition',modes:[['仅查同格','Same cell only'],['连查邻格','Include adjacent cells']],frames:3,draw:neighbors},
  {id:'double-buffer',name:['双缓冲','Double buffering'],title:['一帧能传亮几盏灯？','How many lights can turn on in one frame?'],subject:['更新顺序','Update order'],slug:'pattern-double-buffer',modes:[['就地更新','Update in place'],['读取快照','Read a snapshot']],frames:4,preview:1,draw:relay},
  {id:'fixed-step',name:['固定步长','Fixed timestep'],title:['剩下的几毫秒去哪了？','Where do the leftover milliseconds go?'],subject:['游戏循环','Game loop'],slug:'pattern-game-loop',modes:[['丢弃余量','Drop remainder'],['保留余量','Carry remainder']],frames:4,draw:fixedStep},
  {id:'undo',name:['指令撤销','Undo command'],title:['棋子能退回原位吗？','Can the piece return to its start?'],subject:['命令模式','Command pattern'],slug:'pattern-command',modes:[['反向指令','Reverse command'],['恢复旧值','Restore position']],frames:3,draw:command},
  {id:'health',name:['生命上限','Max health'],title:['换装备，血条该涨多少？','How should new gear change the health bar?'],subject:['GAS 属性','GAS attributes'],slug:'gas-source-max-percent',modes:[['保留点数','Keep points'],['保留比例','Keep percentage']],frames:3,preview:1,draw:health},
  {id:'focus',name:['背包焦点','Inventory focus'],title:['按一下向下，会选中谁？','Which item gets focus when you press Down?'],subject:['方向导航','Directional navigation'],slug:'xag-ui-navigation',modes:[['四列背包','Four columns'],['两列背包','Two columns']],frames:3,preview:1,draw:focus},
  {id:'dirty',name:['变换缓存','Transform cache'],title:['父节点移动，要重算几次？','How often does a parent move force a recompute?'],subject:['世界变换','World transforms'],slug:'pattern-dirty-flag',modes:[['变更即算','Compute on change'],['读取时算','Compute on read']],frames:5,preview:3,draw:dirty},
  {id:'pool',name:['对象池','Object pool'],title:['是谁关掉了第二条浮字？','What hid the second popup?'],subject:['对象生命周期','Object lifetime'],slug:'pattern-object-pool',modes:[['只认槽位','Match slot only'],['核对世代','Match checkout token']],frames:4,draw:pool},
  {id:'feedback',name:['追赶机制','Catch-up mechanics'],title:['多上一人，比分就能追平吗？','Can one extra player close the gap?'],subject:['游戏机制','Game mechanics'],slug:'book-negative-feedback-gap',modes:[['固定人数','Fixed teams'],['落后增员','Reinforce trailing team']],frames:4,draw:feedback},
  ...additionalExperiments,
];
