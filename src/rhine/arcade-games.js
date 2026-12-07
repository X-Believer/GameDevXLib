const width = 360;
const height = 216;
export const arcadePalettes = {
  dark: {
    background:'#111e28', grid:'#21313b', alternate:'#0b121a', alternateGrid:'#192431',
    gold:'#d8bb89', ink:'#ecede4', cold:'#86a7a8', rose:'#da8d83', muted:'#3d535f', cutout:'#111e28',
    wall:'#2c414b', frightened:'#7199ba', violet:'#c29db6', olive:'#9eae86',
    stackBorder:'#293c46', stackEmpty:'#192a33',
    pieces:['#d8bb89','#86a7a8','#da8d83','#a3abbc','#aab98e','#bd9eb5','#8fa9c2'],
  },
  light: {
    background:'#f4f1ea', grid:'#cdd6d3', alternate:'#e4ebe8', alternateGrid:'#becdc9',
    gold:'#805720', ink:'#25373d', cold:'#3c6c71', rose:'#9c483d', muted:'#58717a', cutout:'#f4f1ea',
    wall:'#849d9b', frightened:'#41688d', violet:'#8a537c', olive:'#587244',
    stackBorder:'#8fa3a0', stackEmpty:'#e6e9e0',
    pieces:['#956530','#447578','#9c544a','#626f87','#5d754a','#865a7c','#456c94'],
  },
};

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

function grid(ctx, theme, spacing=18, alternate=false) {
  rect(ctx,alternate?theme.alternate:theme.background,0,0,width,height);
  ctx.strokeStyle=alternate?theme.alternateGrid:theme.grid;
  ctx.beginPath();
  for (let x=spacing; x<width; x+=spacing) { ctx.moveTo(x+.5,0); ctx.lineTo(x+.5,height); }
  for (let y=spacing; y<height; y+=spacing) { ctx.moveTo(0,y+.5); ctx.lineTo(width,y+.5); }
  ctx.stroke();
}

const steps = {left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]};
const limit = (value,min,max) => Math.max(min,Math.min(max,value));
const distance = ([ax,ay],[bx,by]) => Math.abs(ax-bx)+Math.abs(ay-by);
const shuffle = items => {
  for (let i=items.length-1;i>0;i--) {
    const other=Math.floor(Math.random()*(i+1));
    [items[i],items[other]]=[items[other],items[i]];
  }
  return items;
};

function maze() {
  const layout=[
    '###################',
    '#o.......#.......o#',
    '#.##.###.#.###.##.#',
    '#.................#',
    '###.#.##...##.#.###',
    '#.....#  H  #.....#',
    '......#     #......',
    '#.....#     #.....#',
    '#.###.##. .##.###.#',
    '#........S........#',
    '#.#.##.#####.##.#.#',
    '#o...............o#',
    '###################',
  ];
  const tunnel=6;
  const tileId=([x,y])=>y*layout[0].length+x;
  const spawn=[9,9], nest=[9,5];
  const maps=new Map();
  const open=layout.flatMap((row,y)=>[...row].flatMap((tile,x)=>tile==='#'?[]:[[x,y]]));
  const chasers=[
    {home:[1,1],shade:'rose',lead:0},
    {home:[17,1],shade:'cold',lead:3},
    {home:[1,11],shade:'violet',lead:-3},
    {home:[17,11],shade:'olive',lead:1},
  ];
  const game={score:0,value:3,level:1,end:null,live:true,action,draw,update};
  let dots, player, requested, power, combo, ready, stageTime, started, bonus, thresholds, ping;
  refill();

  function refill() {
    dots=new Map();
    layout.forEach((row,y)=>[...row].forEach((tile,x)=>{
      if(tile==='.' || tile==='o') dots.set(tileId([x,y]),tile==='o');
    }));
    game.remaining=dots.size;
    thresholds=[Math.floor(dots.size*.68),Math.floor(dots.size*.32)];
    bonus=0;
    resetActors();
  }
  function resetActors() {
    player={at:spawn,from:spawn,time:0,dir:null};
    chasers.forEach((unit,index)=>Object.assign(unit,{at:nest,from:nest,time:-index*.48,dir:null,returning:false}));
    requested=null;
    ready=.65;
    started=false;
    power=0;
    stageTime=0;
    ping=0;
  }
  function neighbor([x,y],[dx,dy]) {
    const col=(x+dx+layout[0].length)%layout[0].length;
    const row=y+dy;
    if((x+dx!==col && y!==tunnel) || !layout[row] || layout[row][col]==='#') return null;
    return [col,row];
  }
  function action(key) {
    if(!steps[key]) return;
    requested=steps[key];
    started=true;
  }
  function move(actor,at,dir) {
    actor.from=distance(actor.at,at)>1?at:actor.at;
    actor.at=at;
    actor.dir=dir;
  }
  function turnPlayer() {
    const next=neighbor(player.at,requested ?? [0,0]);
    const forward=player.dir && neighbor(player.at,player.dir);
    if(next && requested) move(player,next,requested);
    else if(forward) move(player,forward,player.dir);
    else player.from=player.at;
    const id=tileId(player.at);
    if(dots.has(id)) {
      const powered=dots.get(id);
      dots.delete(id);
      game.remaining=dots.size;
      game.score+=powered?50:10;
      if(powered) { power=Math.max(3,6-(game.level-1)*.45); combo=0; }
      if(dots.size===thresholds[0]) {
        thresholds.shift();
        bonus=8;
      }
    }
    if(bonus>0 && id===tileId(spawn)) {
      game.score+=100;
      bonus=0;
    }
  }
  function turnChaser(unit,index) {
    const all=Object.values(steps).flatMap(dir=>{
      const at=neighbor(unit.at,dir);
      return at?[{at,dir}]:[];
    });
    const forward=all.filter(({dir})=>!unit.dir || dir[0]!==-unit.dir[0] || dir[1]!==-unit.dir[1]);
    const options=forward.length && !unit.returning?forward:all;
    const [dx,dy]=player.dir ?? [0,0];
    const projected=[player.at[0]+dx*unit.lead,player.at[1]+dy*unit.lead];
    const retreat=power>0 && !unit.returning;
    const patrol=stageTime%23<5 || (index===3 && distance(unit.at,player.at)<5);
    const target=unit.returning?nest:retreat?player.at:patrol?unit.home:projected;
    const paths=routesTo(target);
    options.sort((a,b)=>(retreat?-1:1)*(paths[tileId(a.at)]-paths[tileId(b.at)]));
    const {at,dir}=options[0];
    move(unit,at,dir);
    if(unit.returning && distance(at,nest)===0) { unit.returning=false; unit.time=-.45; }
  }
  function routesTo(target) {
    // Build at most one distance map per walkable cell, including the wraparound tunnel.
    const tile=open.reduce((best,at)=>distance(at,target)<distance(best,target)?at:best);
    const start=tileId(tile);
    if(maps.has(start)) return maps.get(start);
    const paths=new Int16Array(layout.length*layout[0].length).fill(-1);
    const queue=[tile];
    paths[start]=0;
    for(let i=0;i<queue.length;i++) {
      for(const dir of Object.values(steps)) {
        const next=neighbor(queue[i],dir);
        if(!next || paths[tileId(next)]>=0) continue;
        paths[tileId(next)]=paths[tileId(queue[i])]+1;
        queue.push(next);
      }
    }
    maps.set(start,paths);
    return paths;
  }
  function interval(unit) {
    if(unit===player) return Math.max(.092,.14-(game.level-1)*.004);
    if(unit.returning) return .075;
    return Math.max(.12,.196-(game.level-1)*.008)+(power>0?.06:0);
  }
  function update(dt) {
    if(!started) return;
    if(ready>0) { ready-=dt; return; }
    stageTime+=dt;
    power=Math.max(0,power-dt);
    bonus=Math.max(0,bonus-dt);
    ping=Math.max(0,ping-dt);
    const old=player.at;
    player.time+=dt;
    if(player.time>=interval(player)) { player.time-=interval(player); turnPlayer(); }
    for(const [index,unit] of chasers.entries()) {
      const prior=unit.at;
      const vulnerable=!unit.returning && unit.time>=0;
      unit.time+=dt;
      if(unit.time>=interval(unit)) { unit.time-=interval(unit); turnChaser(unit,index); }
      const crossed=distance(old,unit.at)===0 && distance(player.at,prior)===0;
      if(!vulnerable || unit.returning || (distance(player.at,unit.at)!==0 && !crossed)) continue;
      if(power>0) {
        game.score+=200*2**combo++;
        unit.returning=true;
        ping=.32;
      } else {
        game.value--;
        if(game.value===0) game.end='lost';
        else resetActors();
        return;
      }
    }
    if(!dots.size) { game.level++; refill(); }
  }
  function draw(ctx, theme=arcadePalettes.dark) {
    const {gold,ink,cold,cutout}=theme;
    grid(ctx,theme,16);
    const ox=37.5,oy=10.5,cell=15;
    const center=(x,y)=>[ox+(x+.5)*cell,oy+(y+.5)*cell];
    function where(unit) {
      const mix=limit(unit.time/interval(unit),0,1);
      return center(...unit.at.map((v,i)=>unit.from[i]+(v-unit.from[i])*mix));
    }
    layout.forEach((row,y)=>[...row].forEach((tile,x)=>{
      if(tile==='#') rect(ctx,theme.wall,ox+x*cell+1,oy+y*cell+1,cell-2,cell-2);
    }));
    for(const [id,powered] of dots) {
      const across=layout[0].length;
      const [x,y]=center(id%across,Math.floor(id/across));
      if(powered) {
        ctx.strokeStyle=gold;
        ctx.strokeRect(x-4.5,y-4.5,9,9);
      } else rect(ctx,gold,x-1,y-1,2,2);
    }
    if(bonus>0) diamond(ctx,cold,...center(...spawn),6);
    const scared=power>0 && (power>1.35 || Math.floor(power*8)%2===0);
    for(const unit of chasers) {
      const [x,y]=where(unit);
      if(unit.returning) rect(ctx,ink,x-3,y-1,6,2);
      else {
        rect(ctx,scared?theme.frightened:theme[unit.shade],x-5,y-5,10,10);
        rect(ctx,cutout,x-3,y-2,6,3);
      }
    }
    const [x,y]=where(player);
    diamond(ctx,ping>0?cold:ink,x,y,6);
    diamond(ctx,cutout,x,y,2);
    if(power>0) rect(ctx,gold,37,210,285*power/6,2);
  }
  return game;
}

function runner() {
  const game={score:0,end:null,live:true,action,release,draw,update};
  const obstacles=[];
  const playerX=53, ground=189;
  let time=0, next=1, y=0, velocity=0, duck=false, duckTap=0, distance=0;
  function action(key) {
    if(key==='down') { duck=true; duckTap=.28; }
    if((key==='up' || key==='action') && y===0 && !duck) velocity=260;
  }
  function release(key) {
    if(key==='down') duck=false;
  }
  function body() {
    const h=y===0 && (duck || duckTap>0)?11:25;
    return {x:playerX-(h===11?9:6),y:ground-y-h,w:h===11?28:17,h};
  }
  function update(dt) {
    time+=dt;
    duckTap-=dt;
    if(y>0 || velocity>0) {
      velocity-=(duck?1700:710)*dt;
      y+=velocity*dt;
      if(y<=0) { y=0; velocity=0; }
    }
    const speed=Math.min(295,134+time*3.9);
    distance+=speed*dt;
    game.score=Math.floor(distance/12);
    next-=dt;
    if(next<=0) {
      const drone=time>9 && Math.random()<.36;
      const w=drone?25:14+8*Math.floor(Math.random()*3);
      const h=drone?11:18+Math.floor(Math.random()*13);
      const bottom=drone?ground-(time<15||Math.random()<.64?16:41):ground;
      obstacles.push({x:width,y:bottom-h,w,h,drone});
      next=Math.max(.68,1.02-(speed-134)/500)+Math.random()*.76+w/speed;
    }
    const player=body();
    for(const item of obstacles) {
      item.x-=speed*dt;
      if(overlaps(player,item,3)) { game.end='lost'; break; }
    }
    while(obstacles[0] && obstacles[0].x+obstacles[0].w<0) obstacles.shift();
  }
  function draw(ctx, theme=arcadePalettes.dark) {
    const {gold,ink,cold,rose,muted,cutout}=theme;
    grid(ctx,theme,18,Math.floor(game.score/275)%2===1);
    rect(ctx,muted,0,ground,width,2);
    for(let x=24-(distance%42);x<width;x+=42) rect(ctx,muted,x,ground+8,12,2);
    for(const item of obstacles) {
      const {x,y,w,h}=item;
      if(item.drone) {
        rect(ctx,cold,x,y+3,w,h-5);
        diamond(ctx,ink,x+w/2,y+h/2,5+Math.sin(time*22)*3);
      } else {
        rect(ctx,rose,x+3,y+7,w-6,h-7);
        rect(ctx,rose,x+w/2-2,y,4,8);
        rect(ctx,cutout,x+w/2-2,y+9,4,5);
      }
    }
    const {x,y:top,w,h}=body();
    rect(ctx,gold,x,top+3,w,h-6);
    diamond(ctx,gold,x+w-5,top+6,6);
    rect(ctx,cutout,x+w-6,top+5,3,3);
    const stride=y>0?2:2+Math.floor(time*18)%2*4;
    rect(ctx,gold,x+4,top+h-5,3,stride);
    rect(ctx,gold,x+w-7,top+h-5,3,8-stride);
  }
  return game;
}

function overlaps(a,b,inset=0) {
  return a.x+inset<b.x+b.w && a.x+a.w-inset>b.x
    && a.y+inset<b.y+b.h && a.y+a.h-inset>b.y;
}

function defense() {
  const shipY=199, columns=9, rows=4;
  const game={score:0,value:3,level:1,end:null,live:true,action,release,draw,update};
  const held=new Set();
  let x=width/2, enemies, cover, bolts, shot, direction, nextShot, nextScout, scout, invulnerable;
  wave();
  function wave() {
    enemies=Array.from({length:columns*rows},(_,index)=>({
      x:76+index%columns*24,y:36+Math.floor(index/columns)*17+Math.min(23,(game.level-1)*5),
      w:12,h:9,row:Math.floor(index/columns),column:index%columns,
    }));
    cover=[68,171,274].flatMap(left=>Array.from({length:15},(_,i)=>({
      x:left+(i%5)*5,y:160+Math.floor(i/5)*5,w:5,h:5,
    })).filter((_,i)=>![0,4,12].includes(i)));
    direction=1;
    bolts=[];
    shot=null;
    scout=null;
    nextShot=.8;
    nextScout=12+Math.random()*5;
    invulnerable=0;
  }
  function fire() {
    if(!shot) shot={x:x-1,y:shipY-15,w:2,h:8};
  }
  function action(key) {
    held.add(key);
    if(key==='action') fire();
    if(key==='left' || key==='right') x=limit(x+(key==='left'?-7:7),10,width-10);
  }
  function release(key) { held.delete(key); }
  function hitCover(projectile) {
    const index=cover.findIndex(tile=>overlaps(projectile,tile));
    if(index<0) return false;
    cover.splice(index,1);
    return true;
  }
  function update(dt) {
    invulnerable-=dt;
    x=limit(x+(Number(held.has('right'))-Number(held.has('left')))*155*dt,10,width-10);
    if(held.has('action')) fire();
    const advance=direction*(19+Math.min(28,(game.level-1)*4)+(1-enemies.length/(columns*rows))**2*69)*dt;
    const edge=enemies.some(enemy=>enemy.x+advance<9 || enemy.x+enemy.w+advance>width-9);
    for(const enemy of enemies) {
      if(edge) enemy.y+=9;
      else enemy.x+=advance;
    }
    if(edge) direction*=-1;
    if(enemies.some(enemy=>enemy.y+enemy.h>=shipY-10)) { game.end='lost'; return; }
    for(let i=cover.length-1;i>=0;i--) {
      if(enemies.some(enemy=>overlaps(enemy,cover[i]))) cover.splice(i,1);
    }
    nextShot-=dt;
    if(nextShot<=0 && bolts.length<4) {
      const attacker=enemies[Math.floor(Math.random()*enemies.length)];
      const front=enemies.findLast(enemy=>enemy.column===attacker.column);
      bolts.push({x:front.x+front.w/2-1,y:front.y+front.h,w:2,h:7});
      nextShot=Math.max(.33,.85-game.level*.065)+Math.random()*.6;
    }
    nextScout-=dt;
    if(!scout && nextScout<=0) {
      scout={x:-22,y:14,w:20,h:8};
      nextScout=14+Math.random()*7;
    }
    if(scout) {
      scout.x+=86*dt;
      if(scout.x>width) scout=null;
    }
    // Split projectile movement into short segments so thin cover cannot be skipped.
    for(let slices=Math.ceil(dt/.012), step=dt/slices;slices>0;slices--) {
      if(shot) {
        shot.y-=288*step;
        const index=enemies.findIndex(enemy=>overlaps(shot,enemy));
        if(shot.y<0 || hitCover(shot)) shot=null;
        else if(index>=0) {
          game.score+=(rows-enemies[index].row)*10;
          enemies.splice(index,1);
          shot=null;
          if(!enemies.length) { game.level++; wave(); return; }
        } else if(scout && overlaps(shot,scout)) {
          game.score+=50*(1+Math.floor(Math.random()*4));
          scout=shot=null;
        }
      }
      for(let i=bolts.length-1;i>=0;i--) {
        const bolt=bolts[i];
        bolt.y+=(99+Math.min(100,game.level*11))*step;
        if(bolt.y>height || hitCover(bolt)) bolts.splice(i,1);
        else if(invulnerable<=0 && overlaps(bolt,{x:x-10,y:shipY-8,w:20,h:11})) {
          bolts.splice(i,1);
          game.value--;
          if(!game.value) { game.end='lost'; return; }
          invulnerable=1.2;
        }
      }
    }
  }
  function draw(ctx, theme=arcadePalettes.dark) {
    const {gold,ink,cold,rose,muted,cutout}=theme;
    grid(ctx,theme);
    if(scout) {
      rect(ctx,cold,scout.x,scout.y+3,scout.w,5);
      diamond(ctx,ink,scout.x+10,scout.y+3,5);
    }
    for(const {x,y,w,h,row} of enemies) {
      rect(ctx,row%2===0?rose:cold,x,y,w,h);
      rect(ctx,cutout,x+2,y+3,w-4,2);
      rect(ctx,ink,x+w/2-1,y+3,2,2);
    }
    for(const {x,y,w,h} of cover) rect(ctx,muted,x,y,w-1,h-1);
    for(const {x,y,w,h} of bolts) rect(ctx,rose,x,y,w,h);
    if(shot) rect(ctx,ink,shot.x,shot.y,shot.w,shot.h);
    rect(ctx,muted,0,shipY+6,width,2);
    if(invulnerable<=0 || Math.floor(invulnerable*12)%2===0) {
      diamond(ctx,gold,x,shipY-4,11);
      rect(ctx,gold,x-10,shipY-3,20,5);
      rect(ctx,cutout,x-2,shipY-6,4,4);
    }
  }
  return game;
}

const modules=[
  [[0,1],[1,1],[2,1],[3,1]],
  [[0,0],[1,0],[0,1],[1,1]],
  [[1,0],[0,1],[1,1],[2,1]],
  [[0,0],[0,1],[1,1],[2,1]],
  [[2,0],[0,1],[1,1],[2,1]],
  [[1,0],[2,0],[0,1],[1,1]],
  [[0,0],[1,0],[1,1],[2,1]],
];

function stack({english=false}={}) {
  const columns=10, rows=20, hidden=2;
  const empty=()=>Array(columns).fill(-1);
  const board=Array.from({length:rows+hidden},empty);
  const queue=[];
  const game={score:0,value:0,level:1,end:null,live:true,action,draw,update};
  let piece, bank=null, bankUsed=false, gravity, lock, resets;
  spawn(take());
  function take() {
    if(queue.length<2) queue.push(...shuffle(modules.map((_,i)=>i)));
    return queue.shift();
  }
  function spawn(id) {
    piece={id,x:3,y:1,tiles:modules[id]};
    gravity=lock=resets=0;
    if(!room(piece)) game.end='lost';
  }
  function room({x,y,tiles}) {
    return tiles.every(([dx,dy])=>board[y+dy]?.[x+dx]===-1);
  }
  function lower() { return {...piece,y:piece.y+1}; }
  function land() {
    let projected=piece;
    while(room({...projected,y:projected.y+1})) projected={...projected,y:projected.y+1};
    return projected;
  }
  function settle() {
    for(const [dx,dy] of piece.tiles) board[piece.y+dy][piece.x+dx]=piece.id;
    let complete=0;
    for(let row=board.length-1;row>=0;) {
      if(board[row].includes(-1)) row--;
      else { board.splice(row,1); board.unshift(empty()); complete++; }
    }
    game.score+=[0,100,300,500,800][complete]*game.level;
    game.value+=complete;
    game.level=1+Math.floor(game.value/10);
    bankUsed=false;
    if(board.slice(0,hidden).some(row=>row.some(tile=>tile>=0))) game.end='lost';
    else spawn(take());
  }
  function adjust(options) {
    const choice=options.find(room);
    if(!choice) return;
    if(!room(lower()) && resets<12) { lock=0; resets++; }
    piece=choice;
  }
  function action(key) {
    if(key==='action') {
      const floor=land();
      game.score+=2*(floor.y-piece.y);
      piece=floor;
      settle();
    } else if(key==='down' && room(lower())) {
      piece=lower();
      game.score++;
    } else if(key==='left' || key==='right') {
      adjust([{...piece,x:piece.x+(key==='left'?-1:1)}]);
    } else if((key==='up' || key==='rotateLeft') && piece.id!==1) {
      const edge=piece.id===0?3:2;
      const tiles=piece.tiles.map(([x,y])=>key==='up'?[edge-y,x]:[y,edge-x]);
      adjust([[0,0],[-1,0],[1,0],[-2,0],[2,0],[0,-1]].map(([dx,dy])=>({
        ...piece,x:piece.x+dx,y:piece.y+dy,tiles,
      })));
    } else if(key==='hold' && !bankUsed) {
      const stored=bank;
      bank=piece.id;
      spawn(stored ?? take());
      bankUsed=true;
    }
  }
  function update(dt) {
    gravity+=dt;
    const interval=Math.max(.07,.68*.8**(game.level-1));
    if(gravity>=interval) {
      gravity-=interval;
      if(room(lower())) piece=lower();
    }
    if(!room(lower())) {
      lock+=dt;
      if(lock>=.42) settle();
    } else if(resets<12) lock=0;
  }
  function draw(ctx, theme=arcadePalettes.dark) {
    const {pieces,stackBorder,stackEmpty,cutout,ink}=theme;
    grid(ctx,theme);
    const size=10,left=130,top=8;
    rect(ctx,stackBorder,left-2,top-2,columns*size+4,rows*size+4);
    function tile(x,y,id,outline=false) {
      if(outline) {
        ctx.strokeStyle=pieces[id];
        ctx.strokeRect(x+2,y+2,size-4,size-4);
      } else {
        rect(ctx,id<0?stackEmpty:pieces[id],x+.5,y+.5,size-1,size-1);
        if(id>=0) rect(ctx,cutout,x+2,y+3,5,1);
      }
    }
    function show({id,tiles,x,y},outline=false) {
      for(const [dx,dy] of tiles) {
        const row=y+dy-hidden;
        if(row>=0) tile(left+(x+dx)*size,top+row*size,id,outline);
      }
    }
    for(let row=0;row<rows;row++)
      for(let col=0;col<columns;col++) tile(left+col*size,top+row*size,board[row+hidden][col]);
    show(land(),true);
    show(piece);
    ctx.fillStyle=ink;
    ctx.font='11px system-ui';
    ctx.fillText(english?'HOLD':'暂存',48,53);
    ctx.fillText(english?'NEXT':'下一个',266,53);
    if(bank!==null) for(const [x,y] of modules[bank]) tile(48+x*size,65+y*size,bank,bankUsed);
    for(const [x,y] of modules[queue[0]]) tile(266+x*size,65+y*size,queue[0]);
  }
  return game;
}

export const canvasGames = {maze,runner,defense,stack};
