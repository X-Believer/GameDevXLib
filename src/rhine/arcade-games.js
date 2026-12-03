const width = 360;
const height = 216;
const gold = '#d8bb89';
const pale = '#ecede4';
const cold = '#86a7a8';
const rose = '#da8d83';
const muted = '#3d535f';
const dark = '#111e28';
const moduleColors = [gold, cold, rose];

export const gameSize = {width, height};

function rect(ctx, color, x, y, w, h) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function diamond(ctx, color, x, y, radius) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y-radius);
  ctx.lineTo(x+radius, y);
  ctx.lineTo(x, y+radius);
  ctx.lineTo(x-radius, y);
  ctx.closePath();
  ctx.fill();
}

function grid(ctx, spacing=18) {
  rect(ctx,dark,0,0,width,height);
  ctx.strokeStyle='#21313b';
  ctx.beginPath();
  for (let x=spacing; x<width; x+=spacing) { ctx.moveTo(x+.5,0);ctx.lineTo(x+.5,height); }
  for (let y=spacing; y<height; y+=spacing) { ctx.moveTo(0,y+.5);ctx.lineTo(width,y+.5); }
  ctx.stroke();
}

const steps = {left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
const limit = (value,min,max) => Math.max(min,Math.min(max,value));

function maze() {
  const map = [
    '###############',
    '#S...#...#...E#',
    '#.##.#.#.#.##.#',
    '#.*.....#...*.#',
    '#.#.#.#...#.#.#',
    '#...*.#.*.#...#',
    '###.#.#.#.#.###',
    '#...#...*...*.#',
    '###############',
  ];
  const samples = [];
  for (const [y,row] of map.entries()) {
    for (const [x,tile] of [...row].entries()) if (tile==='*') samples.push([x,y]);
  }
  const patrols = [
    [[3,3],[4,3],[5,3],[4,3]],
    [[9,7],[10,7],[11,7],[10,7]],
  ];
  const game = {score:0, value:3, target:samples.length, end:null, live:false, action, draw};
  let x=1, y=1, turn=0;
  function action(key) {
    const move=steps[key];
    if (!move || game.end) return;
    const nx=x+move[0], ny=y+move[1];
    if (map[ny]?.[nx]==='#') return;
    const oldX=x, oldY=y;
    x=nx;
    y=ny;
    const collides=patrols.some(path=>{
      const [px,py]=path[turn%path.length];
      const [qx,qy]=path[(turn+1)%path.length];
      return (qx===x&&qy===y) || (px===x&&py===y&&qx===oldX&&qy===oldY);
    });
    turn++;
    if (collides) {
      game.value--;
      if (!game.value) game.end='lost';
      x=y=1;
      return;
    }
    const found=samples.findIndex(([sx,sy])=>sx===x&&sy===y);
    if (found>=0) { samples.splice(found,1); game.score++; }
    if (map[y][x]==='E' && !samples.length) game.end='won';
  }
  function draw(ctx) {
    grid(ctx,20);
    const ox=30, oy=18, cell=20;
    function center(x,y) { return [ox+x*cell+cell/2,oy+y*cell+cell/2]; }
    for (const [row,line] of map.entries()) {
      for (const [col,tile] of [...line].entries()) {
        if (tile==='#') rect(ctx,'#2c414b',ox+col*cell+1,oy+row*cell+1,cell-2,cell-2);
      }
    }
    const [ex,ey]=center(13,1);
    ctx.strokeStyle=samples.length?muted:gold;
    ctx.strokeRect(ex-7.5,ey-7.5,15,15);
    for (const [sx,sy] of samples) diamond(ctx,gold,...center(sx,sy),4);
    for (const path of patrols) {
      const [px,py]=center(...path[turn%path.length]);
      rect(ctx,rose,px-6,py-6,12,12);
      rect(ctx,dark,px-3,py-1,6,2);
    }
    const [cx,cy]=center(x,y);
    diamond(ctx,pale,cx,cy,8);
    diamond(ctx,dark,cx,cy,2);
  }
  return game;
}

function runner() {
  const game = {score:0,value:3,end:null,live:true,action,draw,update};
  const obstacles=[];
  const playerX=52;
  const laneY=lane=>63+47*lane;
  let activeLane=1, time=0, next=.8, hop=0, cooldown=0, shield=0, distance=0;
  function action(key) {
    if (key==='up') activeLane=limit(activeLane-1,0,2);
    if (key==='down') activeLane=limit(activeLane+1,0,2);
    if (key==='action' && cooldown<=0) { hop=.42;cooldown=.8; }
  }
  function update(dt) {
    time+=dt;
    hop-=dt;
    cooldown-=dt;
    shield-=dt;
    next-=dt;
    const speed=Math.min(210,106+time*2.3);
    distance+=speed*dt/16;
    game.score=Math.floor(distance);
    if (next<=0) {
      obstacles.push({x:width+12,lane:Math.floor(Math.random()*3),hit:false});
      next=Math.max(.53,1.03-time*.008)+Math.random()*.43;
    }
    for (const item of obstacles) {
      item.x-=speed*dt;
      if (!item.hit && shield<=0 && hop<=0 && item.lane===activeLane && Math.abs(item.x-playerX)<17) {
        item.hit=true;
        game.value--;
        shield=.8;
        if (!game.value) game.end='lost';
      }
    }
    while (obstacles[0]?.x < -20) obstacles.shift();
  }
  function draw(ctx) {
    grid(ctx);
    for(let lane=0;lane<3;lane++) {
      const y=laneY(lane);
      rect(ctx,lane===activeLane?'#2d414a':'#253640',0,y-17,width,34);
      for (let x=18-(distance*9%36);x<width;x+=36) rect(ctx,muted,x,y+12,13,2);
    }
    for (const {x,lane,hit} of obstacles) {
      diamond(ctx,hit?muted:rose,x,laneY(lane),12);
      rect(ctx,dark,x-2,laneY(lane)-5,4,10);
    }
    const y=laneY(activeLane)-(hop>0?Math.sin(hop/.42*Math.PI)*17:0);
    diamond(ctx,shield>0?cold:gold,playerX,y,12);
    diamond(ctx,dark,playerX,y,4);
  }
  return game;
}

function defense() {
  const sent=[];
  const jammers=[];
  const game={score:0,value:4,target:18,end:null,live:true,action,draw,update};
  const xOf=lane=>60+60*lane;
  let lane=2, age=0, spawn=.45, cooldown=0;
  function action(key) {
    if(key==='left') lane=limit(lane-1,0,4);
    if(key==='right') lane=limit(lane+1,0,4);
    if(key==='action'&&cooldown<=0) { sent.push({lane,y:181});cooldown=.28; }
  }
  function update(dt) {
    age+=dt;
    spawn-=dt;
    cooldown-=dt;
    if(spawn<=0) {
      jammers.push({lane:Math.floor(Math.random()*5),y:14});
      spawn=Math.max(.6,1.08-age*.012)+Math.random()*.28;
    }
    for(const ball of sent) ball.y-=280*dt;
    for(const jammer of jammers) jammer.y+=Math.min(53,31+age*.65)*dt;
    for(let i=sent.length-1;i>=0;i--) {
      const ball=sent[i];
      const hit=jammers.findIndex(jammer=>jammer.lane===ball.lane&&Math.abs(jammer.y-ball.y)<13);
      if(hit!==-1) {
        jammers.splice(hit,1);
        game.score++;
      }
      if(hit!==-1 || ball.y<0) sent.splice(i,1);
    }
    for(let i=jammers.length-1;i>=0;i--) {
      if(jammers[i].y<190) continue;
      jammers.splice(i,1);
      game.value=Math.max(0,game.value-1);
    }
    if(game.score>=game.target) game.end='won';
    else if(!game.value) game.end='lost';
  }
  function draw(ctx) {
    grid(ctx);
    for(let i=0;i<5;i++) {
      rect(ctx,muted,xOf(i)-.5,16,1,171);
      rect(ctx,i===lane?gold:muted,xOf(i)-21,190,42,5);
    }
    for(const jammer of jammers) {
      const x=xOf(jammer.lane), y=jammer.y;
      diamond(ctx,rose,x,y,9);
      rect(ctx,dark,x-2,y-4,4,8);
    }
    for(const ball of sent) rect(ctx,pale,xOf(ball.lane)-1.5,ball.y-5,3,10);
    diamond(ctx,gold,xOf(lane),180,10);
    diamond(ctx,dark,xOf(lane),180,3);
  }
  return game;
}

function stack() {
  const columns=8, rows=10;
  const board=Array.from({length:rows},()=>Array(columns).fill(-1));
  const offsets=[[0,1],[1,0],[0,-1],[-1,0]];
  const game={score:0,target:24,end:null,live:true,action,draw,update};
  let x=3,y=0,turn=0,colors=randomPair(),gravity=0;
  function randomPair() { return [Math.floor(Math.random()*3),Math.floor(Math.random()*3)]; }
  function position(px=x,py=y,rotation=turn) {
    const [dx,dy]=offsets[rotation];
    return [[px,py],[px+dx,py+dy]];
  }
  function room(px,py,rotation) {
    return position(px,py,rotation).every(([xx,yy])=>board[yy]?.[xx]===-1);
  }
  function resolve() {
    for (;;) {
      const marked=new Set();
      for (let row=0;row<rows;row++) {
        for (let col=0;col<columns;col++) {
          const color=board[row][col];
          if (color<0) continue;
          if (board[row][col+1]===color && board[row][col+2]===color) {
            for(let dx=0;dx<3;dx++) marked.add(row*columns+col+dx);
          }
          if (board[row+1]?.[col]===color && board[row+2]?.[col]===color) {
            for(let dy=0;dy<3;dy++) marked.add((row+dy)*columns+col);
          }
        }
      }
      if (!marked.size) return;
      game.score+=marked.size;
      for (const index of marked) board[Math.floor(index/columns)][index%columns]=-1;
      for(let col=0;col<columns;col++) {
        const kept=board.map(row=>row[col]).filter(color=>color>=0);
        kept.unshift(...Array(rows-kept.length).fill(-1));
        for(let row=0;row<rows;row++) board[row][col]=kept[row];
      }
    }
  }
  function settle() {
    position().forEach(([xx,yy],index)=>{ board[yy][xx]=colors[index]; });
    resolve();
    x=3;y=0;turn=0;colors=randomPair();gravity=0;
    if(game.score>=game.target) game.end='won';
    else if(!room(x,y,turn)) game.end='lost';
  }
  function step() {
    if(room(x,y+1,turn)) y++;
    else settle();
  }
  function action(key) {
    if (key==='action') {
      while (room(x,y+1,turn)) y++;
      settle();
    } else if (key==='down') step();
    else {
      const nx=x+(key==='left'?-1:key==='right'?1:0);
      const rotation=key==='up'?(turn+1)%4:turn;
      if(room(nx,y,rotation)){x=nx;turn=rotation;}
    }
  }
  function update(dt) {
    gravity+=dt;
    if(gravity>=.61){gravity=0;step();}
  }
  function draw(ctx) {
    grid(ctx);
    const size=20, left=100, top=7;
    rect(ctx,'#293c46',left-2,top-2,columns*size+4,rows*size+4);
    function tile(col,row,color,faint=false) {
      const x=left+col*size,y=top+row*size;
      rect(ctx,color<0?'#192a33':moduleColors[color],x+1,y+1,size-2,size-2);
      if(color>=0 && !faint) rect(ctx,dark,x+5,y+5,10,2);
    }
    for(let row=0;row<rows;row++)
      for(let col=0;col<columns;col++) tile(col,row,board[row][col]);
    let ghostY=y;
    while(room(x,ghostY+1,turn)) ghostY++;
    ctx.save();
    ctx.globalAlpha=.28;
    position(x,ghostY).forEach(([col,row],i)=>tile(col,row,colors[i],true));
    ctx.restore();
    position().forEach(([col,row],i)=>tile(col,row,colors[i]));
  }
  return game;
}

export const canvasGames = {maze,runner,defense,stack};
