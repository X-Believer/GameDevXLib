import { arcadeCatalog } from '../lib/arcade-catalog.js';
import { isEnglish } from '../lib/paths.js';
import { canvasGames, gameSize } from './arcade-games.js';
import './arcade.css';

const language = isEnglish ? 1 : 0;
const text = (zh,en) => isEnglish ? en : zh;
const movements = {
  left:['向左','Left','←'],right:['向右','Right','→'],
  up:['向上','Up','↑'],down:['向下','Down','↓'],
};
const keyActions = {
  ArrowLeft:'left', a:'left', ArrowRight:'right', d:'right',
  ArrowUp:'up', w:'up', ArrowDown:'down', s:'down', ' ':'action',
};
const stats = {
  maze:[['样本','Samples'],['安全次数','Retries']],
  runner:[['距离','Distance'],['护盾','Shield']],
  defense:[['已拦截','Intercepted'],['中继耐久','Relay power']],
  stack:[['已修复','Repaired']],
  cards:[['已配对','Matched'],['尝试次数','Attempts']],
};

let instance;
export function openArcade(opener) {
  instance ??= createArcade();
  instance.open(opener);
}

function createArcade() {
  const dialog=document.createElement('dialog');
  dialog.id='archive-arcade';
  dialog.setAttribute('aria-labelledby','arcade-title');
  dialog.innerHTML =
    '<header><h2 id="arcade-title">'+text('小游戏','Mini games')+'</h2>' +
    '<button type="button" data-arcade-close aria-label="'+text('关闭小游戏','Close mini games')+'">×</button></header>' +
    '<ul class="arcade-menu"></ul>' +
    '<section class="arcade-play" hidden aria-labelledby="arcade-game">' +
      '<div class="arcade-top"><h3 id="arcade-game"></h3><p data-score></p></div>' +
      '<div class="arcade-guide"><p data-instructions></p>' +
        '<details class="arcade-classic"><summary>'+text('经典游戏介绍','About the classic')+'</summary>' +
        '<p data-classic-intro></p><a data-classic-source target="_blank" rel="noopener">'+text('原作或规则资料 ↗','Original game or rules ↗')+'</a></details></div>' +
      '<canvas tabindex="0" width="'+gameSize.width+'" height="'+gameSize.height+'"></canvas>' +
      '<div class="arcade-cards" hidden></div>' +
      '<p class="arcade-result" role="status"></p>' +
      '<div class="arcade-controls" aria-label="'+text('游戏操作','Game controls')+'"></div>' +
      '<div class="arcade-session">' +
        '<button type="button" data-arcade-back>'+text('返回选单','All games')+'</button>' +
        '<button type="button" data-arcade-pause>'+text('暂停','Pause')+'</button>' +
        '<button type="button" data-arcade-reset>'+text('重新开始','Restart')+'</button>' +
      '</div>' +
    '</section>';
  document.body.append(dialog);

  const menu=dialog.querySelector('.arcade-menu');
  const play=dialog.querySelector('.arcade-play');
  const canvas=dialog.querySelector('canvas');
  const ctx=canvas.getContext('2d',{alpha:false});
  const cards=dialog.querySelector('.arcade-cards');
  const controls=dialog.querySelector('.arcade-controls');
  const result=dialog.querySelector('.arcade-result');
  const score=dialog.querySelector('[data-score]');
  const pause=dialog.querySelector('[data-arcade-pause]');
  const classic=dialog.querySelector('.arcade-classic');
  let opener, current, model, frame=0, stamp=0, paused=false;

  for (const item of arcadeCatalog) {
    const li=document.createElement('li');
    const button=document.createElement('button');
    button.type='button';
    button.dataset.game=item.id;
    const mark=document.createElement('span');
    mark.className='arcade-icon arcade-icon-'+item.mark;
    mark.setAttribute('aria-hidden','true');
    const title=document.createElement('strong');
    title.textContent=item.title[language];
    const summary=document.createElement('span');
    summary.textContent=item.variant[language]+' · '+item.summary[language];
    button.append(mark,title,summary);
    li.append(button);
    menu.append(li);
  }

  function refresh() {
    const labels=stats[current.id];
    const total=model.target ? ' / '+model.target : '';
    const first=labels[0][language]+' '+model.score+total;
    const second=labels[1] ? '　'+labels[1][language]+' '+model.value : '';
    if(score.textContent!==first+second) score.textContent=first+second;
    if(model.draw) model.draw(ctx);
    if(model.end) {
      result.textContent=model.end==='won' ? text('任务完成。','Task complete.') :
        text('本局结束，可以重新开始。','Run ended. Start again to retry.');
      pause.disabled=true;
    }
  }

  function tick(now) {
    frame=0;
    if (!model?.live || model.end || paused || !dialog.open) return;
    if (now-stamp>=31) {
      model.update(Math.min(.065,(now-stamp)/1000));
      stamp=now;
      refresh();
    }
    if(!model.end) frame=requestAnimationFrame(tick);
  }

  function stopFrame() {
    cancelAnimationFrame(frame);
    frame=0;
  }

  function schedule() {
    if (!model.live || model.end || paused || frame) return;
    stamp=performance.now();
    frame=requestAnimationFrame(tick);
  }

  function clear() {
    stopFrame();
    model?.dispose?.();
    model=undefined;
    paused=false;
  }

  function pick(item) {
    clear();
    current=item;
    result.textContent='';
    dialog.querySelector('#arcade-game').textContent=item.title[language];
    dialog.querySelector('[data-instructions]').textContent=
      text('本站玩法','Site variant')+' · '+item.variant[language]+' — '+item.keys[language];
    dialog.querySelector('[data-classic-intro]').textContent=item.intro[language];
    dialog.querySelector('[data-classic-source]').href=item.source;
    classic.open=false;
    controls.replaceChildren();
    canvas.setAttribute('aria-label',item.title[language]);
    canvas.hidden=item.id==='cards';
    cards.hidden=item.id!=='cards';
    pause.hidden=item.id==='cards';
    pause.disabled=false;
    pause.textContent=text('暂停','Pause');
    if(item.id==='cards') {
      model=makePairs(cards,refresh);
    } else {
      if(!ctx) {
        result.textContent=text('当前浏览器无法绘制小游戏。','This browser could not draw the game.');
        pause.disabled=true;
      } else {
        model=canvasGames[item.id]();
      }
      for(const action of item.actions) {
        const labels=item[action] ?? movements[action];
        const button=document.createElement('button');
        button.type='button';
        button.dataset.arcadeAction=action;
        if (labels[2]) {
          const direction=document.createElement('span');
          direction.textContent=labels[2];
          direction.setAttribute('aria-hidden','true');
          const label=document.createElement('span');
          label.textContent=labels[language];
          label.className='arcade-direction-label';
          button.setAttribute('aria-label', labels[language]);
          button.append(direction,label);
        } else button.textContent=labels[language];
        controls.append(button);
      }
    }
    menu.hidden=true;
    play.hidden=false;
    if(model) { refresh();schedule(); }
    (item.id==='cards' ? cards.querySelector('button') : canvas).focus({preventScroll:true});
  }

  function showMenu() {
    clear();
    current=undefined;
    play.hidden=true;
    menu.hidden=false;
    menu.querySelector('button').focus({preventScroll:true});
  }

  function togglePause() {
    if (!model || model.end || pause.hidden) return;
    paused=!paused;
    stopFrame();
    pause.textContent=paused?text('继续','Resume'):text('暂停','Pause');
    result.textContent=paused?text('已暂停。','Paused.'):'';
    if (!paused) {
      canvas.focus({preventScroll:true});
      schedule();
    }
  }

  function perform(action) {
    if (!model?.action || paused || model.end) return;
    model.action(action);
    if (!model.live || model.end) refresh();
  }

  classic.addEventListener('toggle',()=>{
    if(classic.open && model?.live && !paused) togglePause();
  });

  dialog.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if (!button) return;
    if ('arcadeClose' in button.dataset) { dialog.close(); return; }
    if ('arcadeBack' in button.dataset) { showMenu(); return; }
    if ('arcadePause' in button.dataset) { togglePause(); return; }
    if ('arcadeReset' in button.dataset && current) { pick(current); return; }
    if (button.dataset.game) { pick(arcadeCatalog.find(item=>item.id===button.dataset.game)); return; }
    if (button.dataset.arcadeAction) perform(button.dataset.arcadeAction);
  });
  dialog.addEventListener('keydown',event=>{
    event.stopPropagation();
    if (!current || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key==='Escape' || (event.key===' ' && event.target.closest?.('button, a, summary'))) return;
    const action=keyActions[event.key] ?? keyActions[event.key.toLowerCase()];
    if (action && current.actions?.includes(action)) {
      event.preventDefault();
      perform(action);
    }
    if (event.key.toLowerCase()==='p') togglePause();
  });
  dialog.addEventListener('close',()=>{
    clear();
    document.documentElement.removeAttribute('data-arcade-open');
    opener?.focus({preventScroll:true});
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden && dialog.open && model?.live && !model.end && !paused) togglePause();
  });
  return {
    open(button) {
      if(dialog.open) return;
      opener=button;
      dialog.showModal();
      document.documentElement.setAttribute('data-arcade-open','');
      showMenu();
    },
  };
}

function makePairs(surface,onChange) {
  const marks=['◆','✦','▲','▣','●','⬢'];
  const names=[
    ['菱形','Diamond'],['星形','Star'],['三角形','Triangle'],
    ['方框','Square'],['圆形','Circle'],['六边形','Hexagon'],
  ];
  const deck=[0,1,2,3,4,5,0,1,2,3,4,5];
  for(let i=deck.length-1;i>0;i--) {
    const other=Math.floor(Math.random()*(i+1));
    [deck[i],deck[other]]=[deck[other],deck[i]];
  }
  const game={score:0,value:0,target:6,end:null,live:false,dispose};
  let first=null, timer;
  const buttons=deck.map((symbol,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.dataset.card=String(index);
    button.addEventListener('click',()=>flip(button,symbol,index));
    hide(button,index);
    return button;
  });
  surface.replaceChildren(...buttons);
  function hide(button,index) {
    delete button.dataset.face;
    button.textContent='✳';
    button.setAttribute('aria-label',isEnglish?'Hidden card '+(index+1):'未翻开的第 '+(index+1)+' 张牌');
  }
  function flip(button,symbol,index) {
    if(timer || button.dataset.face || game.end) return;
    button.dataset.face='open';
    button.textContent=marks[symbol];
    button.setAttribute('aria-label',names[symbol][language]);
    if(!first) { first={button,symbol,index}; return; }
    game.value++;
    if(first.symbol===symbol) {
      first.button.dataset.face=button.dataset.face='matched';
      first=null;
      game.score++;
      if(game.score===game.target) game.end='won';
    } else {
      const previous=first;
      first=null;
      timer=setTimeout(()=>{
        hide(previous.button,previous.index);
        hide(button,index);
        timer=undefined;
      },700);
    }
    onChange();
  }
  function dispose() { clearTimeout(timer); }
  return game;
}
