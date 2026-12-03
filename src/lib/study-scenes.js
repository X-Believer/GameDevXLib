// Coordinates share a 530 × 215 drafting sheet. Only locally authored constants and
// simulation results enter the SVG strings, never text from a URL or a reader.
const ink = '#b4ccd6', amber = '#f1cc8c', dim = '#536e7c', dark = '#1c303c', blue = '#88becb';
const fmt = n => Number(n.toFixed(2));
function line(x, y, x2, y2, color = dim, dashed = false, weight = 1.5) {
  return `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${weight}" ${dashed ? 'stroke-dasharray="4 5"' : ''}/>`;
}
function label(x, y, text, color = ink, anchor = 'middle') {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="${color}">${text}</text>`;
}
function rect(x, y, w, h, fill = dark, stroke = dim) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
}
function dot(x, y, r, color = amber, fill = dark) {
  return `<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}" fill="${fill}" stroke-width="2"/>`;
}
function path(points, color, width = 2, fill = 'none') {
  return `<polyline points="${points.map(p=>p.join(',')).join(' ')}" stroke="${color}" stroke-width="${width}" fill="${fill}" stroke-linejoin="round"/>`;
}
function gridFloor(left, top, width, height, step = 30) {
  let art = rect(left,top,width,height,'#152730',dim);
  for (let x=left+step; x<left+width; x+=step) art+=line(x,top,x,top+height,'#304851');
  for (let y=top+step; y<top+height; y+=step) art+=line(left,y,left+width,y,'#304851');
  return art;
}

function neighbors(mode, frame) {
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
  let art=gridFloor(43,34,444,147,38)+line(210,34,210,181,blue,false,2)+label(204,24,'格界 x = 10',blue);
  const [ox,oy]=project(points[0]);
  art+=`<circle cx="${ox}" cy="${oy}" r="76" fill="#d1ab6911" stroke="${amber}" stroke-dasharray="4 5"/>`;
  points.forEach((p,i)=>{
    const [cx,cy]=project(p);
    if(inspected.includes(i)) art+=line(ox,oy,cx,cy,found.includes(i)?amber:dim,true);
    art+=dot(cx,cy,6,i===0||found.includes(i)?amber:ink)+label(cx+12,cy-10,['A','B','C'][i],ink,'start');
  });
  art+=label(72,204,'查询半径 1',amber,'start')+label(469,204,'格宽 10',ink,'end');
  const text=frame===0?'以 A 为圆心，距离不超过 1 的点算作近邻。':`已检查到 ${['A','B','C'][frame]}：${inspected.length} 个点进入距离测试，找到 ${found.length} 个近邻。${found.length?' B 虽然在邻格，距 A 只有 0.79。':!mode?' B 在另一格，候选阶段便被略过。':''}`;
  return {art,text};
}

function relay(mode,frame) {
  const cells=[1,0,0,0]; let previous=cells.slice();
  for(let tick=0;tick<frame;tick++) {
    previous=cells.slice();
    const read=mode ? previous : cells;
    for(let i=1;i<cells.length;i++) cells[i]=read[i-1];
  }
  let art=label(31,64,'帧前',ink,'start')+label(31,152,'帧后',amber,'start');
  [previous,cells].forEach((row,r)=>row.forEach((v,i)=>{
    const x=135+94*i,y=56+88*r;
    if(i<3) art+=line(x+19,y,x+75,y,dim,true);
    art+=dot(x,y,18,v?amber:dim,v?'#a57a42':dark)+dot(x,y,7,v?'#fff1be':dim,v?'#ffdfa2':dark);
    if(r===0) art+=label(x,22,'ABCD'[i]);
    if(r===1 && i && frame && v!==previous[i]) art+=line(x+1,y-32,x+1,y-24,amber);
  }));
  return {art,text:`第 ${frame} 帧结束，${'ABCD'.slice(0,cells.reduce((a,b)=>a+b,0)).split('').join('、')} 亮着。${mode?'每盏灯只读帧开始时的邻灯状态。':'从左向右更新，后一盏可以读到前一盏刚写入的结果。'}`};
}

function fixedStep(mode,frame) {
  const elapsed=[6,17,15];let remainder=0,totalTicks=0,real=0,art='';
  const names=['第一帧','第二帧','第三帧'];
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
    art+=label(486,y+20,active?`${ticks} 步 / ${mode?'留':'弃'} ${left}`:`+${elapsed[i]} ms`,active?amber:dim,'end');
  }
  return {art,text:`每步 10 ms。经过 ${real} ms，模拟推进 ${totalTicks*10} ms，累计余量 ${remainder} ms。${mode?'余量留给下一帧。':'帧尾不足一步的部分被丢弃。'}`};
}

function command(mode,frame) {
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
  art+=path([[wx,wy],[wx+24,wy-20],[wx+46,wy-20]],ink,1)+label(wx+50,wy-15,'墙',ink,'start');
  const [x,y]=screen(pos+.5,.5);
  if(frame>0){
    const [sx,sy]=screen((frame===1?start:end)+.5,.5);
    art+=line(sx,sy,x,y,amber,true,2)+ellipse(sx,sy,15,6,dim,'none');
  }
  art+=ellipse(x,y+4,20,7,'#16252d','#101d25')
    +rect(x-16,y-7,32,7,'#967347',amber)+ellipse(x,y,16,6,amber,'#957247')
    +ellipse(x,y-7,16,6,amber,'#e9c88d')+dot(x,y-8,2,'#514330','#514330');
  art+=label(44,202,`起点 ${start}  ·  指令 +${request}`,ink,'start')+label(490,202,`棋子 x = ${pos}`,amber,'end');
  const text=['棋子在 2，收到右移 3 格的命令。','墙挡住第 5 格，棋子实际从 2 走到 4。',mode?'撤销读取移动前的坐标，棋子准确回到 2。':'把指令长度倒扣：4 − 3 = 1。实际只移动了两格，棋子退过了起点。'][frame];
  return {art,text};
}

function health(mode,frame) {
  const cap=[100,150,100][frame], current=mode?40*cap/100:40;
  const x=57, scale=2.7, y=108;
  let art=label(x,36,'装备变更前',ink,'start')+rect(x,48,100*scale,21)+rect(x,48,40*scale,21,'#547884',blue);
  art+=label(x,96,'当前状态',amber,'start')+rect(x,y,cap*scale,36)+rect(x,y,current*scale,36,'#96794f',amber);
  for(let val=0;val<=150;val+=10) art+=line(x+val*scale,150,x+val*scale,val%50===0?161:156,dim);
  for(let val=0;val<=150;val+=50) art+=label(x+val*scale,185,val);
  art+=label(470,64,'40/100',ink,'end');
  return {art,text:`${['起始','装备加成','卸下装备'][frame]}：生命 ${current} / ${cap}，占上限 ${fmt(100*current/cap)}%。${mode?'上限变化时，当前值按原百分比换算。':'上限变化时，当前值维持原来的点数。'}`};
}

function focus(mode,frame) {
  const cols=mode?2:4, id=[3,Math.min(3+cols,7),Math.min(3+cols,7)-cols][frame];
  let art='';
  const w=mode?145:90,h=29,gap=10, start=(530-cols*(w+gap)+gap)/2;
  for(let i=0;i<7;i++){
    const x=start+(i%cols)*(w+gap),y=26+Math.floor(i/cols)*(h+gap);
    art+=rect(x,y,w,h,i+1===id?'#665439':dark,i+1===id?amber:dim)+label(x+w/2,y+21,i+1,i+1===id?amber:ink);
  }
  art+=label(265,203,`背包 ${cols} 列  ·  ${['起始焦点','向下 ↓','向上 ↑'][frame]}`,blue);
  return {art,text:`当前焦点在 ${id} 号。${frame===0?'从 3 号物品出发，比较同一个方向键的落点。':frame===1?`在 ${cols} 列布局中，3 号下方是 ${id} 号。`:'沿同一列返回，焦点重新落在 3 号。'}`};
}

function dirty(mode,frame) {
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
  art+=line(axle,117,sign,94,ink,false,3)+rect(axle-24,106,48,25,'#4c6b76',blue);
  for(const dx of [-15,15]) art+=dot(axle+dx,135,9,ink,'#263944')+dot(axle+dx,135,3,blue);
  art+=line(sign,70,sign,128,ink,false,3)+rect(sign-18,61,36,22,'#7c694b',amber);
  art+=label(axle,90,'父',blue)+label(sign,49,'挂件',ink);
  art+=line(mark,147,mark,158,amber,false,3)+path([[mark-5,143],[mark+5,143],[mark,149],[mark-5,143]],amber,1,amber);
  art+=label(32,23,`父坐标 ${parent}  +  局部偏移 ${local}`,ink,'start')
    +label(492,23,`缓存 ${cached}`,amber,'end')
    +label(32,208,`重算 ${recomputes} 次`,ink,'start')+label(492,208,invalid?'旧缓存待刷新':'世界坐标已同步',invalid?amber:blue,'end');
  return {art,text:`${['初始缓存','父节点第一次移动','父节点第二次移动','父节点第三次移动','读取世界坐标'][frame]}。${invalid?'旧缓存已标记失效，读取时才计算。':`缓存为 ${cached}。`}${lastRead?`两种策略都返回 24，本次累计重算 ${recomputes} 次。`:''}`};
}

function pool(mode,frame) {
  const generation=frame<2?8:9, oldCallback=8;
  const accepted=frame===3 && (!mode || oldCallback===generation);
  const visible=(frame===0 || frame>=2) && !accepted;
  const owner=frame<2?'甲':'乙';
  let art=label(111,37,'借出记录',ink)+label(385,37,'浮字槽位 0',blue);
  art+=rect(36,57,155,40,'#253946',dim)+label(114,83,'甲 / 编号 8',ink);
  art+=rect(36,113,155,40,frame>=2?'#4c4636':dark,frame>=2?amber:dim)+label(114,139,'乙 / 编号 9',frame>=2?amber:dim);
  art+=line(202,frame<2?78:133,302,100,amber,true)+rect(309,58,152,81,visible?'#344c56':dark,visible?blue:dim);
  art+=label(385,92,visible?`角色${owner}`:'已隐藏',visible?amber:ink)+label(385,123,`世代 ${generation}`,ink);
  const text=['甲借出 0 号槽，预约稍后隐藏这次浮字。','甲的浮字先行归还，槽位暂时空闲。','乙借到同一槽位，新的借出编号是 9。',accepted?'甲的旧回调按槽位隐藏，乙还在显示的浮字被提前关掉。':'回调携带编号 8，当前是 9；旧回调被忽略，乙的浮字继续显示。'][frame];
  return {art,text};
}

function feedback(mode,frame) {
  let a=0,b=0, firstBoost=0;
  const diffs=[0], round=[0,4,8,12][frame];
  for(let r=1;r<=round;r++){
    const boost=mode && a-b>=30; // Tenths of a point avoid threshold rounding.
    if(boost&&!firstBoost)firstBoost=r;
    a+=12;b+=boost?12:8;diffs.push((a-b)/10);
  }
  const px=r=>64+r*32, py=v=>162-v*23;
  let art=gridFloor(64,47,384,115,32)+label(65,33,'甲领先的分数',ink,'start');
  for(const r of [0,4,8,12]) art+=label(px(r),188,r);
  art+=label(487,186,'轮',ink)+line(64,py(3),448,py(3),amber,true)+label(483,py(3)+5,'3 分',amber);
  art+=path(diffs.map((v,i)=>[px(i),py(v)]),blue,3)+dot(px(round),py((a-b)/10),6,amber);
  return {art,text:`第 ${round} 轮，预期得分 ${fmt(a/10)} 比 ${fmt(b/10)}，分差 ${fmt((a-b)/10)}。${firstBoost?`从第 ${firstBoost} 轮起乙增派一人，此后分差持平。`:mode?'乙落后至少 3 分时，下一轮增派一人。':'双方始终各两人，甲每轮多得 0.4 分。'}`};
}

export const experiments = [
  {name:'薄墙碰撞'},
  {name:'空间近邻',title:'隔着格线，还是邻居吗？',subject:'空间分区',slug:'pattern-spatial-partition',link:'阅读跨格近邻分析',modes:['仅查同格','连查邻格'],frames:3,draw:neighbors},
  {name:'双缓冲',title:'一帧能传亮几盏灯？',subject:'更新顺序',slug:'pattern-double-buffer',link:'阅读双缓冲与更新顺序',modes:['就地更新','读取快照'],frames:4,preview:1,draw:relay},
  {name:'固定步长',title:'剩下的几毫秒去哪了？',subject:'游戏循环',slug:'pattern-game-loop',link:'阅读固定步长推演',modes:['丢弃余量','保留余量'],frames:4,draw:fixedStep},
  {name:'指令撤销',title:'棋子能退回原位吗？',subject:'命令模式',slug:'pattern-command',link:'阅读命令与撤销',modes:['反向指令','恢复旧值'],frames:3,draw:command},
  {name:'生命上限',title:'换装备，血条该涨多少？',subject:'GAS 属性',slug:'gas-source-max-percent',link:'对照 GAS 属性源码',modes:['保留点数','保留比例'],frames:3,preview:1,draw:health},
  {name:'背包焦点',title:'按一下向下，会选中谁？',subject:'方向导航',slug:'xag-ui-navigation',link:'阅读背包焦点推演',modes:['四列背包','两列背包'],frames:3,preview:1,draw:focus},
  {name:'变换缓存',title:'父节点移动，要重算几次？',subject:'世界变换',slug:'pattern-dirty-flag',link:'阅读变换缓存分析',modes:['变更即算','读取时算'],frames:5,preview:3,draw:dirty},
  {name:'对象池',title:'是谁关掉了第二条浮字？',subject:'对象生命周期',slug:'pattern-object-pool',link:'阅读复用与借出编号',modes:['只认槽位','核对世代'],frames:4,draw:pool},
  {name:'追赶机制',title:'多上一人，比分就能追平吗？',subject:'游戏机制',slug:'book-negative-feedback-gap',link:'阅读负反馈章节解读',modes:['固定人数','落后增员'],frames:4,draw:feedback},
];
