export const PASS=-1, DOUBLE=-2, REDOUBLE=-3, NO_TRUMP=4;
export const suitOf=card=>Math.floor(card/13);
export const rankOf=card=>card%13;
export const sideOf=seat=>seat%2;
export const partnerOf=seat=>(seat+2)%4;
export const nextSeat=seat=>(seat+1)%4;
export const callLevel=bid=>Math.floor(bid/5)+1;
export const callSuit=bid=>bid%5;
const vulnerability=[0,1,2,3,1,2,3,0,2,3,0,1,3,0,1,2];

function deckForDeal() {
  const deck=Array.from({length:52},(_,index)=>index);
  for(let i=deck.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  return deck;
}

export function newBridgeBoard(number=1,deck=deckForDeal()) {
  const dealer=(number-1)%4;
  const hands=[[],[],[],[]];
  deck.forEach((card,index)=>hands[(dealer+index+1)%4].push(card));
  for(const hand of hands) hand.sort((a,b)=>b-a);
  return {
    number,deck,dealer,vulnerability:vulnerability[(number-1)%16],hands,turn:dealer,
    phase:'auction',auction:[],bid:null,passes:0,contract:null,revealed:false,
    trick:[],lastTrick:[],tricks:[0,0],result:null,
  };
}

export function legalCalls(board) {
  if(board.phase!=='auction') return [];
  const bid=board.bid;
  const calls=[PASS];
  if(bid && bid.factor===1 && sideOf(board.turn)!==sideOf(bid.seat)) calls.push(DOUBLE);
  if(bid && bid.factor===2 && sideOf(board.turn)===sideOf(bid.seat)) calls.push(REDOUBLE);
  for(let value=(bid?.value ?? -1)+1;value<35;value++) calls.push(value);
  return calls;
}

export function makeCall(board,value) {
  if(!legalCalls(board).includes(value)) return false;
  const {turn:seat}=board;
  board.auction.push({seat,value});
  board.turn=nextSeat(seat);
  if(value===PASS) board.passes++;
  else {
    board.passes=0;
    if(value>=0) board.bid={seat,value,factor:1};
    else board.bid.factor*=2;
  }
  if(!board.bid && board.passes===4) {
    board.phase='done';
    board.result={passedOut:true,score:0};
  } else if(board.bid && board.passes===3) {
    const {value:final,factor}=board.bid;
    const side=sideOf(board.bid.seat);
    const suit=callSuit(final);
    const declarer=board.auction.find(call=>
      call.value>=0 && sideOf(call.seat)===side && callSuit(call.value)===suit).seat;
    board.contract={level:callLevel(final),suit,side,declarer,dummy:partnerOf(declarer),
      factor,vulnerable:Boolean(board.vulnerability & (1<<side))};
    board.turn=nextSeat(declarer);
    board.phase='play';
  }
  return true;
}

export function legalCards(board) {
  if(board.phase!=='play') return [];
  const hand=board.hands[board.turn];
  if(!board.trick.length) return hand;
  const led=suitOf(board.trick[0].card);
  const matching=hand.filter(card=>suitOf(card)===led);
  return matching.length?matching:hand;
}

export function trickWinner(trick,trump) {
  const led=suitOf(trick[0].card);
  function strength(card) {
    const suit=suitOf(card);
    if(suit===trump) return 26+rankOf(card);
    if(suit===led) return 13+rankOf(card);
    return 0;
  }
  return trick.reduce((winner,play)=>strength(play.card)>strength(winner.card)?play:winner).seat;
}

export function playCard(board,card) {
  if(!legalCards(board).includes(card)) return false;
  const {turn:seat}=board;
  const hand=board.hands[seat];
  hand.splice(hand.indexOf(card),1);
  board.trick.push({seat,card});
  board.revealed=true;
  board.turn=nextSeat(seat);
  if(board.trick.length===4) {
    const winner=trickWinner(board.trick,board.contract.suit);
    board.turn=winner;
    board.lastTrick=board.trick;
    board.trick=[];
    board.tricks[sideOf(winner)]++;
    if(board.tricks[0]+board.tricks[1]===13) {
      board.phase='done';
      const taken=board.tricks[board.contract.side];
      const difference=taken-board.contract.level-6;
      const declarerScore=bridgeScore(board.contract,taken);
      board.result={difference,score:board.contract.side?-declarerScore:declarerScore};
    }
  }
  return true;
}

// Duplicate table score for one board, relative to the declaring pair.
export function bridgeScore({level,suit,factor,vulnerable},tricks) {
  const difference=tricks-level-6;
  if(difference<0) {
    const down=-difference;
    if(factor===1) return -down*(vulnerable?100:50);
    const doubled=vulnerable?200+300*(down-1):
      100+200*Math.min(2,down-1)+300*Math.max(0,down-3);
    return -doubled*factor/2;
  }
  const rate=suit<2?20:30;
  const contract=(level*rate+(suit===NO_TRUMP?10:0))*factor;
  const game=contract>=100?(vulnerable?500:300):50;
  const slam=level===7?(vulnerable?1500:1000):level===6?(vulnerable?750:500):0;
  const over=factor===1?rate:(vulnerable?200:100)*factor/2;
  const honor=factor===1?0:25*factor;
  return contract+game+slam+over*difference+honor;
}

export function bridgeBotCall(board) {
  const hand=board.hands[board.turn];
  const points=hand.reduce((sum,card)=>sum+Math.max(0,rankOf(card)-8),0);
  const sizes=[0,0,0,0];
  for(const card of hand) sizes[suitOf(card)]++;
  const suits=[3,2,1,0].sort((a,b)=>sizes[b]-sizes[a]);
  const balanced=Math.min(...sizes)>=2 && sizes.filter(size=>size===2).length<=1;
  const available=legalCalls(board);
  const bid=board.bid;
  const partner=partnerOf(board.turn);
  const open=board.auction.some(call=>call.value>=0 && call.seat===board.turn);
  const partnerCall=board.auction.findLast(call=>call.seat===partner && call.value>=0);
  const major=[3,2].find(suit=>sizes[suit]>=5);
  const own=major ?? suits[0];

  if(!bid) {
    if(points>=15 && points<=17 && balanced) return NO_TRUMP;
    if(points>=12) return major ?? (sizes[1]>sizes[0]?1:0);
    return PASS;
  }
  if(open || (partnerCall && bid.seat!==partner) || callLevel(bid.value)>=4) return PASS;
  if(partnerCall) {
    const target=callSuit(partnerCall.value);
    let proposal;
    if(target===NO_TRUMP && points>=10 && callLevel(bid.value)<3) proposal=2*5+NO_TRUMP;
    else if(target>=2 && target<4 && sizes[target]>=3 && points>=6) {
      proposal=(points>=12?3:points>=10?2:1)*5+target;
    } else if(target<2 && major!==undefined && points>=7) proposal=major;
    else if(target<4 && balanced && points>=6) proposal=(points>=13?2:0)*5+NO_TRUMP;
    return available.includes(proposal)?proposal:PASS;
  }
  const overcall=available.find(call=>call>=0 && callSuit(call)===own);
  return sizes[own]>=5 && points>=10 && overcall!==undefined && callLevel(overcall)<=2?overcall:PASS;
}

export function bridgeBotCard(board) {
  const choices=[...legalCards(board)].sort((a,b)=>rankOf(a)-rankOf(b));
  const seat=board.turn;
  if(!board.trick.length) {
    for(let suit=3;suit>=0;suit--) {
      const run=choices.filter(card=>suitOf(card)===suit);
      const high=run.at(-1);
      if(run.length>=3 && rankOf(high)>=10 && run.at(-3)===high-2 && run.at(-2)===high-1) return high;
    }
    const longest=[3,2,1,0].map(suit=>choices.filter(card=>suitOf(card)===suit))
      .sort((a,b)=>b.length-a.length)[0];
    return longest[0];
  }
  const trump=board.contract.suit;
  const current=trickWinner(board.trick,trump);
  if(sideOf(current)===sideOf(seat)) return choices[0];
  const winners=choices.filter(card=>trickWinner([...board.trick,{seat,card}],trump)===seat);
  if(!winners.length) return choices[0];
  return board.trick.length===3?winners[0]:winners.at(-1);
}
