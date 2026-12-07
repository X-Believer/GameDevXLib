import { arcadeCatalog } from '../lib/arcade-catalog.js';
import { isEnglish } from '../lib/paths.js';
import { readSiteSettings, watchSiteSettings } from '../lib/site-settings';
import { arcadePalettes, canvasGames, gameSize } from './arcade-games.js';
import { mountBridge } from './arcade-bridge.js';
import './arcade.css';

const language = isEnglish ? 1 : 0;
const text = (zh,en) => isEnglish ? en : zh;
const sessionGlyph = symbol => '<span class="arcade-session-glyph" aria-hidden="true">'+symbol+'</span>';
const movements = {
  left:['向左','Left','←'],right:['向右','Right','→'],
  up:['向上','Up','↑'],down:['向下','Down','↓'],
};
const keyActions = {
  ArrowLeft:'left', a:'left', ArrowRight:'right', d:'right',
  ArrowUp:'up', w:'up', ArrowDown:'down', s:'down', ' ':'action', z:'rotateLeft', c:'hold',
};
const stats = {
  maze:[['score','分数','Score'],['remaining','剩余豆子','Dots left'],['value','生命','Lives'],['level','关卡','Stage']],
  runner:[['score','距离','Distance']],
  defense:[['score','分数','Score'],['value','生命','Lives'],['level','波次','Wave']],
  stack:[['score','分数','Score'],['value','消行','Lines'],['level','等级','Level']],
  cards:[['score','已配对','Matched'],['value','尝试次数','Attempts']],
};

export function mountArcade(host, gameId) {
  const game=arcadeCatalog.find(item=>item.id===gameId);
  if (!game) throw new Error('Unknown arcade game: '+gameId);
  const lifetime=new AbortController();
  const options={signal:lifetime.signal};
  host.querySelector('.arcade-placeholder').outerHTML =
    '<div class="arcade-play">' +
      '<section class="arcade-field" aria-labelledby="preview-title">' +
        '<div class="arcade-board">' +
          '<canvas tabindex="0" width="'+gameSize.width+'" height="'+gameSize.height+'"></canvas>' +
          '<div class="arcade-cards" hidden></div>' +
          '<div class="arcade-bridge" role="region" aria-label="'+text('桥牌牌桌','Bridge table')+'" tabindex="0" hidden></div>' +
        '</div>' +
      '</section>' +
      '<div class="arcade-score">' +
        '<p data-score></p>' +
        '<p class="arcade-result" role="status"></p>' +
      '</div>' +
      '<aside class="arcade-guide" aria-labelledby="arcade-classic-title" tabindex="-1">' +
        '<div class="arcade-session">' +
          '<button type="button" data-action="back">'+sessionGlyph('←')+'<span class="arcade-session-label">'+text('返回磁带','Back to tapes')+'</span></button>' +
          '<button type="button" data-arcade-pause>'+sessionGlyph('▶')+'<span class="arcade-session-label"></span></button>' +
          '<button type="button" data-arcade-reset>'+sessionGlyph('↻')+'<span class="arcade-session-label">'+text('重新开始','Restart')+'</span></button>' +
          '<button type="button" data-arcade-card-mode hidden></button>' +
        '</div>' +
        '<div class="arcade-guide-copy">' +
          '<h3 id="arcade-classic-title">'+text('经典游戏介绍','About the classic')+'</h3>' +
          '<p data-classic-intro></p>' +
          '<a data-classic-source target="_blank" rel="noopener">'+text('原作或规则资料 ↗','Original game or rules ↗')+'</a>' +
          '<p data-instructions></p>' +
        '</div>' +
      '</aside>' +
      '<button type="button" class="arcade-guide-jump" title="'+text('经典游戏介绍','About the classic')+'"' +
        ' aria-label="'+text('经典游戏介绍','About the classic')+'">ⓘ</button>' +
    '</div>';
  const canvas=host.querySelector('canvas');
  const ctx=canvas.getContext('2d',{alpha:false});
  const cards=host.querySelector('.arcade-cards');
  const bridge=host.querySelector('.arcade-bridge');
  const controls=document.createElement('div');
  controls.className='arcade-controls';
  controls.setAttribute('role','group');
  controls.setAttribute('aria-label',text('游戏操作','Game controls'));
  host.append(controls);
  const result=host.querySelector('.arcade-result');
  const score=host.querySelector('[data-score]');
  const pause=host.querySelector('[data-arcade-pause]');
  const pauseLabel=pause.querySelector('.arcade-session-label');
  const pauseGlyph=pause.querySelector('.arcade-session-glyph');
  const guide=host.querySelector('.arcade-guide');
  const preview=host.querySelector('.preview-scroll');
  const cardMode=host.querySelector('[data-arcade-card-mode]');
  let current, model, frame=0, stamp=0, paused=false, waitingForInput=false;
  let theme=readSiteSettings().colorTheme;
  const inputs=new Map();
  let twoPlayers=false;

  watchSiteSettings(settings=>{
    if (theme===settings.colorTheme) return;
    theme=settings.colorTheme;
    model?.draw?.(ctx,arcadePalettes[theme]);
  },options);

  host.querySelector('.arcade-guide-jump').addEventListener('click',()=>{
    preview.scrollTop=guide.offsetTop;
    guide.focus({preventScroll:true});
  },options);

  function showPauseAction(resume) {
    pauseLabel.textContent=resume?text('继续','Resume'):text('暂停','Pause');
    pauseGlyph.textContent=resume?'▶':'Ⅱ';
  }

  function refresh() {
    const counts=stats[current.id].map(([field,zh,en])=>text(zh,en)+' '+model[field]+
      (field==='score' && model.target?' / '+model.target:''));
    if(current.id==='cards' && twoPlayers) {
      const [first,second]=model.pairs;
      counts[1]=text('玩家 1','P1')+' '+first+'　'+text('玩家 2','P2')+' '+second;
      if(!model.end) counts.push(text('当前回合','Turn')+' '+(model.turn+1));
    }
    const display=counts.join('　');
    if(score.textContent!==display) score.textContent=display;
    if(model.draw) model.draw(ctx,arcadePalettes[theme]);
    if(model.end) {
      result.textContent=model.end==='won' ? text('任务完成。','Task complete.') :
        text('本局结束，可以重新开始。','Run ended. Start again to retry.');
      if(current.id==='cards' && twoPlayers) {
        const [first,second]=model.pairs;
        const player=first>second?1:2;
        result.textContent=first===second?text('平局。','Draw.'):text('玩家 '+player+' 获胜。','Player '+player+' wins.');
      }
      pause.disabled=true;
      releaseInputs();
    }
  }

  function tick(now) {
    frame=0;
    if (!model?.live || model.end || paused || lifetime.signal.aborted) return;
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
    releaseInputs();
    model?.dispose?.();
    model=undefined;
    paused=false;
    waitingForInput=false;
  }

  function pick(item, waitForInput=false) {
    clear();
    current=item;
    result.textContent='';
    host.querySelector('[data-instructions]').textContent=
      text('本站玩法','Site variant')+' · '+item.variant[language]+' — '+item.keys[language];
    host.querySelector('[data-classic-intro]').textContent=item.intro[language];
    host.querySelector('[data-classic-source]').href=item.source;
    controls.replaceChildren();
    canvas.setAttribute('aria-label',item.title[language]);
    const tabletop=item.id==='cards' || item.id==='bridge';
    canvas.hidden=tabletop;
    cards.hidden=item.id!=='cards';
    bridge.hidden=item.id!=='bridge';
    score.hidden=item.id==='bridge';
    cardMode.hidden=item.id!=='cards';
    pause.disabled=false;
    showPauseAction(tabletop || waitForInput);
    if(item.id==='cards') {
      cardMode.textContent=twoPlayers?text('双人模式','Two players'):text('单人模式','Solo');
      cardMode.setAttribute('aria-pressed',String(twoPlayers));
      cardMode.setAttribute('aria-label',text('双人模式','Two players'));
      model=makePairs(cards,refresh,twoPlayers);
    } else if(item.id==='bridge') {
      model=mountBridge(bridge,{english:isEnglish});
    } else {
      if(!ctx) {
        result.textContent=text('当前浏览器无法绘制小游戏。','This browser could not draw the game.');
        pause.disabled=true;
      } else {
        model=canvasGames[item.id]({english:isEnglish});
      }
      for(const action of item.actions) {
        const labels=item[action] ?? movements[action];
        const button=document.createElement('button');
        button.type='button';
        button.dataset.arcadeAction=action;
        if (item.holdActions?.includes(action)) button.classList.add('arcade-hold');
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
    if (model?.live && waitForInput) {
      paused=waitingForInput=true;
    }
    if(model && item.id!=='bridge') { refresh();schedule(); }
    if (!waitForInput) focusGame();
  }

  function focusGame(scroll=false) {
    const first=current.id==='bridge'?bridge:current.id==='cards'?cards.querySelector('button'):canvas;
    first?.focus({preventScroll:true});
    if(scroll) first?.scrollIntoView({block:'nearest',inline:'nearest'});
  }

  function togglePause() {
    if (!model || model.end) return;
    if (!model.live) { focusGame(true); return; }
    waitingForInput=false;
    paused=!paused;
    stopFrame();
    releaseInputs();
    showPauseAction(paused);
    result.textContent=paused?text('已暂停。','Paused.'):'';
    if (!paused) {
      focusGame(true);
      schedule();
    }
  }

  function perform(action) {
    if (waitingForInput) togglePause();
    if (!model?.action || paused || model.end) return;
    model.action(action);
    if (!model.live || model.end) refresh();
  }

  function beginInput(input,action) {
    if (waitingForInput) togglePause();
    if(inputs.has(input) || !model?.action || paused || model.end) return;
    const active=[...inputs.values()].includes(action);
    inputs.set(input,action);
    if(!active) perform(action);
  }

  function endInput(input) {
    const action=inputs.get(input);
    if(!action) return;
    inputs.delete(input);
    if(![...inputs.values()].includes(action)) model?.release?.(action);
  }

  function releaseInputs() {
    for(const action of new Set(inputs.values())) model?.release?.(action);
    inputs.clear();
  }

  controls.addEventListener('pointerdown',event=>{
    const button=event.target.closest('[data-arcade-action]');
    const action=button?.dataset.arcadeAction;
    if(event.button!==0 || !current?.holdActions?.includes(action)) return;
    button.setPointerCapture(event.pointerId);
    beginInput(event.pointerId,action);
  });
  for(const eventName of ['pointerup','pointercancel','lostpointercapture']) {
    controls.addEventListener(eventName,event=>endInput(event.pointerId));
  }

  host.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if (!button) return;
    if ('arcadePause' in button.dataset) { togglePause(); return; }
    if ('arcadeCardMode' in button.dataset && current?.id==='cards') {
      twoPlayers=!twoPlayers;
      pick(current);
      cardMode.focus({preventScroll:true});
      return;
    }
    if ('arcadeReset' in button.dataset && current) {
      if(current.id==='bridge') model.restart();
      else pick(current);
      return;
    }
    const action=button.dataset.arcadeAction;
    if (action) {
      if(!current?.holdActions?.includes(action)) perform(action);
      else if(event.detail===0) {
        perform(action);
        if(![...inputs.values()].includes(action)) model?.release?.(action);
      }
    }
  },options);
  host.addEventListener('keydown',event=>{
    if (event.key==='Escape') return;
    event.stopPropagation();
    if (event.target.closest?.('select, input, textarea')) return;
    if (!current || event.ctrlKey || event.metaKey || event.altKey) return;
    if (event.key===' ' && event.target.closest?.('button, a, summary')) return;
    const action=keyActions[event.key] ?? keyActions[event.key.toLowerCase()];
    if (action && (current.actions?.includes(action) || (current.id==='runner' && action==='up'))) {
      event.preventDefault();
      if(current.holdActions?.includes(action)) beginInput(event.code||event.key,action);
      else if(!event.repeat || (current.id==='stack' && ['left','right','down'].includes(action))) perform(action);
    }
    if (event.key.toLowerCase()==='p' && !event.repeat) togglePause();
  },options);
  host.addEventListener('keyup',event=>endInput(event.code||event.key),options);
  function pauseGame() {
    releaseInputs();
    if (model?.live && !model.end && !paused) togglePause();
  }
  host.addEventListener('focusout',event=>{
    if (event.relatedTarget && !host.contains(event.relatedTarget)) pauseGame();
  },options);
  window.addEventListener('blur',pauseGame,options);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) pauseGame();
  },options);
  pick(game,true);
  return {
    focus:focusGame,
    pause:pauseGame,
    dispose() {
      lifetime.abort();
      clear();
      host.replaceChildren();
    },
  };
}

function makePairs(surface,onChange,twoPlayers) {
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
  const game={score:0,value:0,target:6,turn:0,pairs:[0,0],end:null,live:false,dispose};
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
      game.pairs[game.turn]++;
      if(game.score===game.target) game.end='won';
    } else {
      const previous=first;
      first=null;
      timer=setTimeout(()=>{
        hide(previous.button,previous.index);
        hide(button,index);
        timer=undefined;
        if(twoPlayers) { game.turn=1-game.turn; onChange(); }
      },twoPlayers?1250:700);
    }
    onChange();
  }
  function dispose() { clearTimeout(timer); }
  return game;
}
