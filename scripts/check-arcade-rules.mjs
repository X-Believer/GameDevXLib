import assert from 'node:assert/strict';
import { arcadePalettes, canvasGames } from '../src/rhine/arcade-games.js';

function advance(game, seconds, done=()=>false) {
  for(let i=0;i<seconds*40 && !done() && !game.end;i++) game.update(.025);
}

function frame(game, palette) {
  const boxes=[];
  const ctx={
    fillRect(x,y,w,h) { boxes.push({color:this.fillStyle,x,y,w,h}); },
    strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {}, closePath() {},
    stroke() {}, fill() {}, fillText() {},
  };
  game.draw(ctx,palette);
  return boxes;
}

const originalRandom=Math.random;
try {
  Math.random=()=>.5;
  for (const [id,make] of Object.entries(canvasGames)) {
    const game=make();
    for (const palette of Object.values(arcadePalettes)) {
      const [base,...detail]=frame(game,palette);
      assert.equal(base.color,palette.background,id);
      assert(detail.some(box=>box.color!==base.color),id);
    }
  }
  const maze=canvasGames.maze();
  const dots=maze.remaining;
  advance(maze,1);
  assert.equal(maze.score,0,'the maze waits for the first direction');
  maze.action('left');
  advance(maze,2,()=>maze.score>=80);
  assert.equal(maze.score,80,'holding a direction is unnecessary for continuous motion');
  assert.equal(maze.remaining,dots-8);
  maze.action('down');
  advance(maze,.7,()=>maze.score>=140);
  assert.equal(maze.score,140,'a normal dot and a power pellet score differently');
  assert.equal(maze.remaining,dots-10);
  assert(frame(maze).some(box=>box.color==='#7199ba'),'power pellets reverse the chase');

  const originalRun=canvasGames.runner();
  advance(originalRun,5);
  assert.equal(originalRun.end,'lost','the first collision ends the run');
  const jumpRun=canvasGames.runner();
  advance(jumpRun,4,()=>frame(jumpRun).some(box=>box.color==='#da8d83' && box.x<=102));
  jumpRun.action('action');
  advance(jumpRun,.78);
  assert.equal(jumpRun.end,null,'a timed jump clears the first obstacle');
  const duckRun=canvasGames.runner();
  const bodyHeight=()=>frame(duckRun).find(box=>box.color==='#d8bb89' && box.w>=17).h;
  assert.equal(bodyHeight(),19);
  duckRun.action('down');
  advance(duckRun,.42);
  assert.equal(bodyHeight(),5,'holding down keeps the runner crouched');
  duckRun.release('down');
  assert.equal(bodyHeight(),19);

  const defense=canvasGames.defense();
  const drones=()=>frame(defense).filter(box=>(box.color==='#da8d83' || box.color==='#86a7a8') && box.w===12);
  assert.equal(drones().length,36);
  defense.action('action');
  advance(defense,4,()=>defense.score>0);
  defense.release('action');
  assert(defense.score>0,'player fire hits the formation');
  assert(drones().length<36);
  const row=drones()[0].y;
  advance(defense,6,()=>drones()[0].y>row);
  assert(drones()[0].y>row,'the formation descends as it reverses');

  Math.random=()=>.999;
  const stack=canvasGames.stack();
  const put=(moves)=>{
    const direction=moves<0?'left':'right';
    for(let i=0;i<Math.abs(moves);i++) stack.action(direction);
    stack.action('action');
  };
  for(const moves of [-3,-3,1]) put(moves);
  assert.equal(stack.value,0,'a partial row does not clear');
  const before=stack.score;
  put(4);
  assert.equal(stack.value,1,'a full row clears across different module colors');
  assert(stack.score>=before+100);
} finally {
  Math.random=originalRandom;
}

console.log('Verified maze movement and power pellets, runner impact, jumping and ducking, formation fire and descent, and full-row clearing.');
