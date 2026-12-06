import { amber,blue,cell,dim,ink,strongInk,coolFill,warmFill,warmSoft,coolWash,warmWash,
  arrow,dot,fmt,gridFloor,label,line,moving,path,rect,rotating } from './study-drawing.js';
import { cellPoint,traceSearch } from './pathfinding-search.js';

const road = [0,1,2,3,4,5,6];
const degrees = Math.PI / 180;

const routeMap = ['.......','S.mmm.G','.......'].join('');
const routeBoard = {
  columns:7, rows:3, start:routeMap.indexOf('S'), goal:routeMap.indexOf('G'),
  tiles:Uint8Array.from(routeMap,cell => cell==='m' ? 5 : 1),
};
let routes;
function weightedRoute(mode,frame,t) {
  routes ??= ['bfs','dijkstra'].map(algorithm => traceSearch(routeBoard,algorithm));
  const result=routes[mode];
  const inspected=frame===4 ? result.steps : result.steps.slice(0,Math.ceil(result.steps.length*frame/4));
  const visited=new Set(inspected.map(step=>step.index));
  const point=index => cellPoint(index,7).map((cell,axis) => [85,56][axis]+60*cell);
  let art='';
  for (let index=0; index<routeMap.length; index++) {
    const [x,y]=point(index), mud=routeMap[index]==='m';
    art+=rect(x-25,y-23,50,46,visited.has(index)?(mud?warmFill:coolFill):(mud?warmSoft:cell));
    const text=routeMap[index].replace('.', '1').replace('m','5');
    art+=label(x,y+5,text,mud?amber:ink);
  }
  if (frame===4) {
    const points=result.path.map(point);
    art+=path(points,amber,3)+dot(...points[0],5,amber)+dot(...points.at(-1),5,amber,amber);
  } else if (inspected.length) {
    const [x,y]=point(inspected.at(-1).index);
    art+=moving('search',x,y,rect(-25,-23,50,46,'none',amber));
  }
  art+=label(58,213,t('普通地形 1','Floor 1'),ink,'start')+label(470,213,t('泥地 5','Mud 5'),amber,'end');
  const moves=result.path.length-1, cost=result.cost;
  return {art,text:frame===4
    ? t(`找到一条 ${moves} 步的路线，实际地形代价 ${cost}。`,`Path length: ${moves} steps. Terrain cost: ${cost}.`)
    : t(`已展开 ${inspected.length} 格。${mode?'下一格按累计地形代价决定。':'下一格按已走步数决定。'}`,
        `Expanded ${inspected.length} cells. ${mode?'Cumulative terrain cost sets the order.':'Move count sets the order.'}`)};
}

function rollback(mode,frame,t) {
  const states=frame<3 ? [[0],[0,2],[0,2,4,6]][frame] : mode && frame===4 ? [0,1,3,5] : [0,1];
  const x=value=>66+59*value;
  let art=gridFloor(42,46,446,98,28)+line(x(0),99,x(6),99,dim,true);
  road.forEach(position=>{art+=line(x(position),140,x(position),149,dim)+label(x(position),171,position);});
  if(frame>=3) art+=line(x(0),99,x(6),99,dim,true)+dot(x(6),99,13,dim);
  art+=path(states.map(pos=>[x(pos),99]),frame>=3?blue:ink,3);
  const current=states.at(-1);
  art+=moving(frame>=3?'confirmed':'predicted',x(current),99,dot(0,0,12,amber,warmFill)+dot(0,0,3,strongInk,strongInk));
  art+=label(42,25,t('位置 / 格','Position / cells'),ink,'start')+label(487,25,`x = ${current}`,amber,'end');
  const messages=[
    t('角色从格点 0 出发。客户端每次移动指令走 2 格。','Start at cell 0. Each local movement command adds two cells.'),
    t('客户端预测第 1 帧走到格点 2。','The client predicts cell 2 at tick 1.'),
    t('等待服务器时，客户端继续执行两条输入，预测到格点 6。','Two more pending inputs take the prediction to cell 6.'),
    t('服务器说第 1 帧实际上在格点 1，客户端回到确认位置。','The server confirms cell 1 for tick 1. Restore that state.'),
    mode?t('从格点 1 重放余下两条输入，最终到格点 5。','Replay the two pending inputs from cell 1 to reach cell 5.')
      :t('停在旧的确认位置 1，两条尚未确认的本地输入未体现在当前画面。','Staying at acknowledged cell 1 drops the two pending inputs from the current view.'),
  ];
  return {art,text:messages[frame]};
}

function snapshots(mode,frame,t) {
  const time=frame*25, a=60, b=460, visible=mode?a+(b-a)*time/100:time===100?b:a;
  const point=60+time*4;
  let art=gridFloor(41,51,448,79,25)+line(a,91,b,91,blue,true,2);
  art+=dot(a,91,12,blue)+dot(b,91,12,blue)+label(a,36,'A',ink)+label(b,36,'B',ink);
  art+=moving(mode?'proxy':'sample-'+visible,visible,91,rect(-11,-11,22,22,warmFill,amber)+dot(0,0,3,strongInk,strongInk));
  art+=line(a,173,b,173,dim,false,2)+moving('time',point,173,dot(0,0,5,amber,amber));
  for(let i=0;i<=4;i++) art+=label(60+i*100,203,`${i*25}${i===4?' ms':''}`);
  return {art,text:t(`渲染时刻 ${time} ms，位置已走过区间的 ${(visible-a)/4}%。${mode?'用已缓冲的 A、B 两点插值。':'沿用左侧快照直到到达 B 的时刻。'}`,
    `At ${time} ms the object is ${(visible-a)/4}% across. ${mode?'Interpolate between buffered A and B.':'Hold the older sample until the time of B.'}`)};
}

function camera(mode,frame,t) {
  const positions=[0,1,2,3,2,1];
  const camera=[0];
  const tolerance=mode ? 1.25 : 0;
  for(let i=1;i<=frame;i++) {
    const offset=positions[i]-camera[i-1];
    camera.push(positions[i]-Math.max(-tolerance,Math.min(tolerance,offset)));
  }
  const center=camera[frame], position=positions[frame], x=v=>164+v*78;
  let art=gridFloor(40,37,449,136,26);
  art+=moving('viewport',x(center),93,
    rect(-108,-47,216,94,coolWash,blue)+line(0,-44,0,44,blue,true)
      +(mode?rect(-78*1.25,-29,156*1.25,58,warmWash,amber):''));
  art+=moving('player',x(position),93,dot(0,0,12,amber,warmFill)+dot(0,0,3,strongInk,strongInk));
  art+=label(41,199,t(`角色 ${position}`,`Player ${position}`),amber,'start')
    +label(489,199,t(`镜头中心 ${center}`,`Camera ${center}`),blue,'end');
  return {art,text:t(`第 ${frame} 步，角色在 ${position}，镜头中心在 ${center}。${mode?'只有越过死区边界，镜头才跟进。':'镜头中心每步都对准角色。'}`,
    `Step ${frame}: player ${position}, camera ${center}. ${mode?'The camera moves only when the player crosses the dead-zone edge.':'The camera centers on the player every step.'}`)};
}

function heading(mode,frame,t) {
  const start=350, difference=mode?20:-340, turn=difference*frame/4;
  const polar=(angle,radius)=>[265+Math.sin(angle*degrees)*radius,107-Math.cos(angle*degrees)*radius];
  const curve=Array.from({length:frame*12+1},(_,i)=>polar(start+(frame?turn*i/(frame*12):0),66));
  let art=dot(265,107,66,dim,cell)+line(188,107,342,107,dim,true)+line(265,32,265,182,dim,true);
  art+=path(curve,blue,3)+rotating('direction',265,107,start+turn,arrow(0,0,0,-66)+dot(0,-66,6,amber,amber));
  art+=dot(...polar(10,78),4,blue,blue)+label(265,22,'0° / 360°',ink);
  art+=label(45,106,'350° → 10°',ink,'start')+label(487,108,t(`已转 ${Math.abs(turn)}°`,`${Math.abs(turn)}° turned`),amber,'end');
  return {art,text:t(`从 350° 指向 10°，计划转动 ${difference}°，已执行 ${Math.abs(turn)}°。`,
    `From 350° to 10°, the chosen turn is ${difference}°. So far it has turned ${Math.abs(turn)}°.`)};
}

function separation(mode,frame,t) {
  const agents=[94,134,198];
  const velocity=[23,13,7];
  const minimum=48;
  for(let tick=0;tick<frame;tick++) {
    const last=[...agents];
    agents.forEach((position,index)=>{
      const repel=last.reduce((sum,other,peer)=>{
        const gap=Math.abs(position-other);
        return peer===index || gap>=minimum ? sum : sum+Math.sign(position-other)*(minimum-gap)*.38;
      },0);
      agents[index]+=velocity[index]+(mode?repel:0);
    });
  }
  const ordered=[...agents].sort((a,b)=>a-b);
  const gap=Math.min(...ordered.slice(1).map((value,i)=>value-ordered[i]));
  let art=gridFloor(45,40,440,134,25)+arrow(376,56,453,56,blue);
  agents.forEach((x,i)=>{
    art+=moving('agent-'+i,x,103+i*13,
      path([[-13,-8],[13,0],[-13,8],[-8,0],[-13,-8]],i===0?amber:blue,2,i===0?warmFill:coolFill));
    if(i) art+=line(agents[i-1],166,x,166,mode?blue:amber,true);
  });
  art+=label(46,205,t(`最小沿线间距 ${fmt(gap)}`,`Smallest x gap ${fmt(gap)}`),amber,'start');
  return {art,text:t(`比较同一条窄通道里的三个单位，第 ${frame} 步最小纵向距离是 ${fmt(gap)}。${mode?'间距小于 48 时会产生分离力。':'后方单位更快，逐渐逼近前方。'}`,
    `At step ${frame}, the smallest gap along the lane is ${fmt(gap)}. ${mode?'Separation pushes neighbors apart inside a gap of 48.':'Faster followers close the gap.'}`)};
}

const samples=[[115,84],[159,96],[213,104],[255,73],[372,113],[391,147],[300,135],[468,80]];
function scatter(mode,frame,t) {
  const attempts=Math.min(frame*2,samples.length), accepted=[];
  const radius=71;
  let art=gridFloor(43,37,444,135,28);
  samples.slice(0,attempts).forEach(([x,y])=>{
    const allowed=!mode || accepted.every(([px,py])=>Math.hypot(x-px,y-py)>=radius);
    if(allowed) accepted.push([x,y]);
    if(mode && allowed) art+=`<circle cx="${x}" cy="${y}" r="${radius}" fill="none" stroke="${blue}" stroke-opacity=".6" stroke-dasharray="3 6" clip-path="url(#study-board-clip)"/>`;
    art+=allowed?dot(x,y,6,amber,warmFill):line(x-5,y-5,x+5,y+5,ink)+line(x-5,y+5,x+5,y-5,ink);
  });
  art+=label(43,200,t(`候选 ${attempts}`,`Candidates ${attempts}`),ink,'start')
    +label(487,200,t(`接受 ${accepted.length}`,`Accepted ${accepted.length}`),amber,'end');
  return {art,text:t(`依次测试了 ${attempts} 个候选，接受 ${accepted.length} 个。${mode?'若离任一已接受点不足 71，就拒绝该候选。':'候选点全部保留，距离很近的点也可能扎堆。'}`,
    `Tested ${attempts} candidates and kept ${accepted.length}. ${mode?'Reject a point within 71 units of an accepted sample.':'Accepting every point can leave tight clusters.'}`)};
}

function corners(cx,cy,w,h,angle) {
  const cos=Math.cos(angle*degrees), sin=Math.sin(angle*degrees);
  return [[-w,-h],[w,-h],[w,h],[-w,h]].map(([x,y])=>[cx+x*cos-y*sin,cy+x*sin+y*cos]);
}
function axes(points) {
  return [0,1].map(i=>{
    const x=points[i+1][0]-points[i][0], y=points[i+1][1]-points[i][1];
    const magnitude=Math.hypot(x,y);
    return [-y/magnitude,x/magnitude];
  });
}
function project(points,[x,y]) {
  const values=points.map(([px,py])=>px*x+py*y);
  return [Math.min(...values),Math.max(...values)];
}
function collision(mode,frame,t) {
  const a=corners(202,86,57,15,36), bx=[340,298,266,241,236][frame], by=[68,59,52,66,103][frame];
  const b=corners(bx,by,54,15,36);
  const tests=(mode?[...axes(a),...axes(b)]:[[1,0],[0,1]]).map(axis=>{
    const first=project(a,axis), second=project(b,axis);
    const gap=Math.max(first[0]-second[1],second[0]-first[1]);
    return {first,second,gap};
  });
  const selected=tests.reduce((best,item)=>item.gap>best.gap?item:best);
  const hit=selected.gap<=0, {first,second}=selected;
  const min=Math.min(first[0],second[0]), max=Math.max(first[1],second[1]), map=val=>76+(val-min)*379/(max-min);
  let art=gridFloor(41,7,446,126,28)
    +path([...a,a[0]],blue,2,coolFill)+moving('box',bx,by,path([...b,b[0]].map(([x,y])=>[x-bx,y-by]),amber,2,warmFill));
  art+=line(67,177,467,177,dim,true)+line(map(first[0]),167,map(first[1]),167,blue,false,7)
    +line(map(second[0]),186,map(second[1]),186,amber,false,7);
  art+=label(42,209,t('最能区分两盒的投影轴','Best separating projection'),ink,'start')
    +label(487,209,hit?t('投影重叠','Overlap'):t('投影分离','Separated'),amber,'end');
  return {art,text:hit
    ? t(mode?'所有候选轴上投影都重叠，两个旋转盒相交。':'只测水平和竖直轴，两盒的轴对齐包围框有重叠。',
      mode?'All candidate axes overlap, so the rotated boxes intersect.':'The horizontal and vertical projections overlap, so the bounding boxes overlap.')
    : t(`发现一条分离轴，两个投影相隔 ${fmt(selected.gap)} 单位。`,`One axis separates the projections by ${fmt(selected.gap)} units.`)};
}

const payoffs=[[3,5],[2,9],[4,6],[1,8]];
function pruning(mode,frame,t) {
  const checked=new Set(), skipped=new Set();
  let best=-Infinity;
  for(let i=0;i<frame;i++) {
    let low=Infinity;
    for(let j=0;j<2;j++) {
      low=Math.min(low,payoffs[i][j]);
      checked.add(i*2+j);
      if(mode && low<=best && j===0){skipped.add(i*2+1);break;}
    }
    best=Math.max(best,low);
  }
  let art=label(265,23,Number.isFinite(best)?`MAX  ${best}`:'MAX',amber)+dot(265,41,7,amber,warmFill);
  payoffs.forEach((values,i)=>{
    const x=82+i*122;
    art+=line(265,43,x,94,i<frame?blue:dim)+dot(x,98,8,i<frame?blue:dim)
      +label(x,129,i<frame && !skipped.has(i*2+1)?Math.min(...values):'MIN',ink);
    values.forEach((value,j)=>{
      const idx=i*2+j, pos=x+(j?25:-25);
      art+=line(x,134,pos,164,checked.has(idx)?blue:dim,skipped.has(idx))
        +rect(pos-16,165,32,27,checked.has(idx)?coolFill:cell)
        +label(pos,184,skipped.has(idx)?'×':checked.has(idx)?value:'?',skipped.has(idx)?amber:ink);
    });
  });
  return {art,text:t(`已检查 ${checked.size}/8 个叶节点，${skipped.size} 个分支叶已剪去。${frame?'当前可保底的最好分数是 '+best+'。':'上层取最大值，下一层取最小值。'}`,
    `Evaluated ${checked.size}/8 leaves and pruned ${skipped.size}. ${frame?'The best bound at the root is '+best+'.':'The root maximizes; the next level minimizes.'}`)};
}

const frustumObjects=[[204,96],[241,169],[311,145],[400,47],[461,116]];
function frustum(mode,frame,t) {
  const center=[106,120,105,92,107][frame], origin=75, near=129, far=440, slope=.23, size=13;
  const half=x=>(x-origin)*slope;
  const polygon=[[near,center-half(near)],[far,center-half(far)],[far,center+half(far)],[near,center+half(near)]];
  let art=gridFloor(40,11,450,182,26)+path([...polygon,polygon[0]],blue,2,coolWash);
  art+=moving('camera',origin,center,path([[-13,-10],[0,-10],[0,-2],[12,-8],[12,8],[0,2],[0,10],[-13,10],[-13,-10]],amber,1.5,warmFill));
  const visible=frustumObjects.map(([x,y])=>x+size>=near && x-size<=far && Math.abs(y-center)-half(x)<=size*Math.hypot(1,slope));
  frustumObjects.forEach(([x,y],i)=>{
    const draw=!mode||visible[i], color=draw?(visible[i]?amber:ink):dim;
    art+=dot(x,y,size,color,draw?(visible[i]?warmFill:coolFill):cell)+label(x,y+5,'ABCDE'[i],color);
  });
  const drawn=mode?visible.filter(Boolean).length:frustumObjects.length;
  art+=label(41,213,t(`提交绘制 ${drawn} / 5`,`Submitted ${drawn} / 5`),amber,'start');
  return {art,text:t(`当前提交 ${drawn} 个物体。${mode?'仅剔除包围圆完全在视锥外的物体，擦到边界也保留。':'所有物体都提交绘制，包括镜头范围以外的物体。'}`,
    `Submitting ${drawn} objects. ${mode?'Cull only bounds fully outside the frustum; keep boundary overlaps.':'Submit every object, including those outside the view.'}`)};
}

export const additionalExperiments = [
  {id:'weighted-route',name:['加权寻路','Weighted pathfinding'],title:['少走两步，真的更快吗？','Is the shorter route faster?'],subject:['搜索与代价','Search and cost'],slug:'game-algorithm-dijkstra',modes:[['BFS 最少步数','BFS · fewest moves'],['Dijkstra 最小代价','Dijkstra · lowest cost']],frames:5,preview:4,draw:weightedRoute},
  {id:'rollback',name:['网络回滚','Network rollback'],title:['服务器说我走错了，怎么办？','What if the server corrects my position?'],subject:['客户端预测','Client prediction'],slug:'game-algorithm-rollback',modes:[['只校正坐标','Correct only'],['校正后重放','Correct and replay']],frames:5,preview:3,draw:rollback},
  {id:'snapshots',name:['快照插值','Snapshot interpolation'],title:['两份快照之间，角色该在哪？','Where is the character between snapshots?'],subject:['网络同步','Network synchronization'],slug:'game-algorithm-snapshot-interpolation',modes:[['沿用旧快照','Hold older sample'],['两点插值','Interpolate']],frames:5,preview:2,draw:snapshots},
  {id:'camera-zone',name:['镜头死区','Camera dead zone'],title:['走一步，镜头一定要跟吗？','Must the camera follow every step?'],subject:['镜头控制','Camera control'],slug:'gdc-2014-camera-mistakes',modes:[['始终居中','Always center'],['允许死区','Use a dead zone']],frames:6,preview:2,draw:camera},
  {id:'angle',name:['角度插值','Angle interpolation'],title:['跨过零度，要转多远？','How far is a turn across zero?'],subject:['最短弧','Shortest arc'],slug:'game-algorithm-slerp',modes:[['直接相减','Raw difference'],['沿最短弧','Shortest arc']],frames:5,preview:2,draw:heading},
  {id:'separation',name:['群体分离','Flock separation'],title:['一群单位怎样避免挤成团？','How does a flock avoid bunching up?'],subject:['Boids 转向','Boids steering'],slug:'game-algorithm-boids',modes:[['不调间距','No spacing rule'],['加入分离力','Apply separation']],frames:6,preview:3,draw:separation},
  {id:'scatter',name:['最小间距采样','Minimum-distance sampling'],title:['随机散布，怎么减少扎堆？','How can random samples avoid clumps?'],subject:['空间采样','Spatial sampling'],slug:'game-algorithm-poisson-disk',modes:[['直接散布','Accept all points'],['检查最小间距','Enforce spacing']],frames:5,preview:4,draw:scatter},
  {id:'sat',name:['分离轴检测','Separating axis test'],title:['两个包围框重叠，盒子碰了吗？','Do overlapping bounds mean a hit?'],subject:['旋转盒碰撞','Rotated-box collision'],slug:'game-algorithm-sat',modes:[['只测水平和竖直','World axes only'],['使用分离轴','Use separating axes']],frames:5,preview:2,draw:collision},
  {id:'pruning',name:['博弈树剪枝','Game-tree pruning'],title:['没看完所有招，也能选对吗？','Can you choose well without searching every move?'],subject:['Alpha–Beta 剪枝','Alpha–beta pruning'],slug:'game-algorithm-alpha-beta',modes:[['遍历全部','Visit all leaves'],['满足边界就剪枝','Prune at the bound']],frames:5,preview:4,draw:pruning},
  {id:'frustum',name:['视锥剔除','Frustum culling'],title:['摄像机看不到的东西，还要画吗？','Does an off-camera object need to draw?'],subject:['可见性判断','Visibility test'],slug:'game-algorithm-frustum-culling',modes:[['全部提交','Submit all'],['剔除视野外','Cull outside view']],frames:5,draw:frustum},
];
