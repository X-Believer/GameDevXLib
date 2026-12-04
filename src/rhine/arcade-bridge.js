import {
  PASS, DOUBLE, REDOUBLE, suitOf, rankOf, callLevel, callSuit, newBridgeBoard,
  legalCalls, makeCall, legalCards, playCard, bridgeBotCall, bridgeBotCard,
} from './bridge-rules.js';

const south=2;
const symbols=['♣','♦','♥','♠','NT'];
const ranks=['2','3','4','5','6','7','8','9','10','J','Q','K','A'];

export function mountBridge(surface,{english}) {
  const text=(zh,en)=>english?en:zh;
  const seats=text(['北','东','南','西'],['North','East','South','West']);
  const suits=text(['梅花','方块','红桃','黑桃','无将'],['clubs','diamonds','hearts','spades','notrump']);
  let board=newBridgeBoard();
  let timer=0, between=false;

  function name(call) {
    return call===PASS?text('不叫','Pass'):call===DOUBLE?text('加倍','Double'):
      call===REDOUBLE?text('再加倍','Redouble'):callLevel(call)+symbols[callSuit(call)];
  }
  function callLabel(call) {
    return call<0?name(call):callLevel(call)+' '+suits[callSuit(call)];
  }
  function cardFace(card) {
    return symbols[suitOf(card)]+ranks[rankOf(card)];
  }
  function cardLabel(card) {
    return text(suits[suitOf(card)]+' '+ranks[rankOf(card)],ranks[rankOf(card)]+' of '+suits[suitOf(card)]);
  }
  function red(card) { return suitOf(card)===1 || suitOf(card)===2; }
  function button(action,label,attributes='') {
    return '<button type="button" data-bridge-action="'+action+'" '+attributes+'>'+label+'</button>';
  }
  function playerTurn() {
    if(board.phase==='auction') return board.turn===south;
    if(board.phase!=='play' || between) return false;
    const {declarer,dummy}=board.contract;
    return board.turn===south && dummy!==south || declarer===south && board.turn===dummy;
  }
  function dealerNote() {
    const situation=text(['双方无局','南北有局','东西有局','双方有局'],['Neither vulnerable','N–S vulnerable','E–W vulnerable','Both vulnerable']);
    const {number,dealer,vulnerability}=board;
    return text('第 '+number+' 副','Board '+number)+' · '+text(seats[dealer]+'发牌',seats[dealer]+' deals')+' · '+situation[vulnerability];
  }
  function contractNote() {
    const contract=board.contract;
    if(!contract) return '';
    const {level,suit,factor,declarer}=contract;
    return level+symbols[suit]+(factor===4?' XX':factor===2?' X':'')+' · '+
      text(seats[declarer]+'为庄家 · 需 '+(6+level)+' 墩',seats[declarer]+' declares · '+(6+level)+' tricks needed');
  }
  function hand(seat,showSideDummy=false) {
    const dummy=board.revealed && board.contract?.dummy===seat && (seat%2===0 || showSideDummy);
    const current=board.turn===seat && board.phase==='play' && !between;
    const actionable=current && playerTurn();
    const allowed=actionable?legalCards(board):[];
    const alwaysRevealed=seat===south || dummy;
    const label=seats[seat]+(seat===south?text(' · 你',' · You'):'')+(dummy?text(' · 明手',' · Dummy'):'');
    const count=board.hands[seat].length;
    let contents='<span class="bridge-card-back" aria-hidden="true"></span> '+text(count+' 张',count+' cards');
    if(alwaysRevealed) {
      const cards=board.hands[seat].map(card=>{
        const attrs=' class="bridge-card'+(red(card)?' bridge-red':'')+'" aria-label="'+cardLabel(card)+'"';
        if(!actionable) return '<span'+attrs+'>'+cardFace(card)+'</span>';
        return button('play',cardFace(card),attrs+' data-card-code="'+card+'"'+(allowed.includes(card)?'':' disabled'));
      }).join('');
      contents='<div class="bridge-hand">'+cards+'</div>';
    }
    return '<section class="bridge-seat '+(showSideDummy?'bridge-side-dummy':'bridge-seat-'+seat)+'"'+
      (current?' data-bridge-turn':'')+'><h4>'+label+'</h4>'+contents+'</section>';
  }
  function auction() {
    const entries=[
      ...Array.from({length:board.dealer},()=>'<span aria-hidden="true">—</span>'),
      ...board.auction.map(call=>'<span aria-label="'+seats[call.seat]+' '+callLabel(call.value)+'">'+name(call.value)+'</span>'),
    ];
    let controls='';
    if(playerTurn() && board.phase==='auction') {
      const legal=legalCalls(board);
      const contracts=legal.filter(call=>call>=0);
      controls='<div class="bridge-calls">'+
        (contracts.length?'<label>'+text('选择定约叫牌','Choose a bid')+
          '<select data-bridge-bid>'+contracts.map(call=>'<option value="'+call+'">'+callLabel(call)+'</option>').join('')+
          '</select></label>'+button('bid',text('叫牌','Bid')):'')+
        legal.filter(call=>call<0).map(call=>button('call',name(call),'data-call-code="'+call+'"')).join('')+'</div>';
    }
    return '<div class="bridge-auction" tabindex="0" aria-label="'+text('叫牌记录','Auction history')+'">'+
      '<div class="bridge-auction-grid">'+seats.map(seat=>'<strong>'+seat+'</strong>').join('')+entries.join('')+'</div></div>'+controls;
  }
  function trick() {
    const plays=between || board.phase==='done'?board.lastTrick:board.trick;
    return '<div class="bridge-trick" aria-label="'+text('桌面出牌','Cards on the table')+'">'+seats.map((seat,index)=>{
      const play=plays.find(entry=>entry.seat===index);
      return '<div><small>'+seat+'</small>'+(play?
        '<strong'+(red(play.card)?' class="bridge-red"':'')+' aria-label="'+cardLabel(play.card)+'">'+cardFace(play.card)+'</strong>':'<span aria-hidden="true">—</span>')+'</div>';
    }).join('')+'</div>';
  }
  function status() {
    if(board.phase==='auction') return playerTurn()?text('轮到你叫牌。','Your call.'):
      text(seats[board.turn]+'方叫牌。',seats[board.turn]+' to call.');
    if(board.phase==='done') {
      if(board.result.passedOut) return text('四家不叫，本副计 0 分。','All four passed. This board scores 0.');
      const {difference,score}=board.result;
      const outcome=difference<0?text('定约宕 '+(-difference)+' 墩','Down '+(-difference)):
        difference>0?text('定约做成，超 '+difference+' 墩','Made with '+difference+' overtrick'+(difference===1?'':'s')):
        text('定约刚好做成','Made exactly');
      return outcome+' · '+text('南北得分','N–S score')+' '+(score>0?'+':'')+score;
    }
    if(between) return text(seats[board.turn]+'方赢得这一墩。',seats[board.turn]+' wins this trick.');
    if(playerTurn()) return board.turn===south?text('轮到你出牌。','Your play.'):text('从明手选一张牌。','Choose a card from dummy.');
    if(board.contract.dummy===south) return text('你是明手，由庄家替你出牌。','You are dummy. Declarer plays your cards.');
    return text(seats[board.turn]+'方出牌。',seats[board.turn]+' to play.');
  }
  function render() {
    const active=document.activeElement;
    const focus=surface.contains(active);
    const historyOpen=surface.querySelector('.bridge-auction-detail')?.open;
    const score=text('南北','N–S')+' '+board.tricks[0]+'　'+text('东西','E–W')+' '+board.tricks[1];
    const boardControls=between && board.phase!=='done'?button('continue',text('下一墩','Next trick')):
      board.phase==='done'?button('next',text('下一副','Next board')):'';
    const dummy=board.contract?.dummy;
    const sideDummy=board.revealed && dummy%2===1?hand(dummy,true):'';
    surface.innerHTML='<div class="bridge-heading"><span>'+dealerNote()+'</span><span>'+score+'</span></div>'+
      (board.contract?'<p class="bridge-contract">'+contractNote()+'</p>':'')+
      '<p class="bridge-status" role="status">'+status()+'</p>'+
      '<div class="bridge-table">'+hand(0)+'<div class="bridge-middle">'+hand(3)+trick()+hand(1)+'</div>'+sideDummy+hand(south)+'</div>'+
      (board.phase==='auction'?auction():'<details class="bridge-auction-detail"'+(historyOpen?' open':'')+'><summary>'+
        text('查看叫牌记录','View auction')+'</summary>'+auction()+'</details>')+boardControls;
    surface.dataset.phase=board.phase;
    if(focus) {
      const selector=active?.matches('.bridge-auction, .bridge-auction-detail summary')?
        (active.matches('summary')?'.bridge-auction-detail summary':'.bridge-auction'):
        'button:not(:disabled), select';
      (surface.querySelector(selector) ?? surface).focus({preventScroll:true});
    }
    schedule();
  }
  function submitCard(card) {
    if(!playCard(board,card)) return;
    between=!board.trick.length;
    render();
  }
  function schedule() {
    if(timer || between || playerTurn() || board.phase==='done' || document.hidden) return;
    timer=setTimeout(()=>{
      timer=0;
      if(document.hidden) return;
      if(board.phase==='auction') {
        makeCall(board,bridgeBotCall(board));
        render();
      } else submitCard(bridgeBotCard(board));
    },board.phase==='auction'?340:460);
  }
  function restart(next=false) {
    clearTimeout(timer);
    timer=0;
    between=false;
    board=next?newBridgeBoard(board.number+1):newBridgeBoard(board.number,board.deck);
    render();
  }
  function click(event) {
    const target=event.target.closest('[data-bridge-action]');
    if(!target) return;
    const action=target.dataset.bridgeAction;
    if(action==='next') restart(true);
    if(action==='continue') { between=false; render(); }
    if(!playerTurn()) return;
    if(action==='play') submitCard(Number(target.dataset.cardCode));
    if(action==='call' || action==='bid') {
      const call=action==='call'?target.dataset.callCode:surface.querySelector('[data-bridge-bid]')?.value;
      if(call!==undefined && makeCall(board,Number(call))) render();
    }
  }
  function dispose() {
    clearTimeout(timer);
    surface.removeEventListener('click',click);
    document.removeEventListener('visibilitychange',schedule);
    surface.replaceChildren();
  }
  surface.addEventListener('click',click);
  document.addEventListener('visibilitychange',schedule);
  render();
  return {live:false,restart,dispose};
}
