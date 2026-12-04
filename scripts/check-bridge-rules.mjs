import assert from 'node:assert/strict';
import {
  PASS, DOUBLE, REDOUBLE, NO_TRUMP, suitOf, newBridgeBoard, legalCalls, makeCall,
  legalCards, trickWinner, playCard, bridgeBotCall, bridgeBotCard, bridgeScore,
} from '../src/rhine/bridge-rules.js';

const sortedDeck=Array.from({length:52},(_,index)=>index);
const scenario=newBridgeBoard(1,sortedDeck);
assert.deepEqual(scenario.hands.map(hand=>hand.length),[13,13,13,13]);
assert.equal(new Set(scenario.hands.flat()).size,52);
assert(!makeCall(scenario,DOUBLE));
assert(makeCall(scenario,2)); // North bids one heart.
assert(makeCall(scenario,DOUBLE));
assert(makeCall(scenario,REDOUBLE));
assert(!makeCall(scenario,REDOUBLE));
assert(!makeCall(scenario,2));
for(let i=0;i<3;i++) assert(makeCall(scenario,PASS));
assert.equal(scenario.contract.factor,4);
assert.equal(scenario.contract.declarer,0);
assert.equal(scenario.contract.dummy,2);
assert.equal(scenario.turn,1,'the player left of declarer makes the opening lead');
assert.equal(scenario.revealed,false);
const led=legalCards(scenario)[0];
assert(playCard(scenario,led));
assert(scenario.revealed);
assert(legalCards(scenario).every(card=>suitOf(card)===suitOf(led)));
assert(!playCard(scenario,scenario.hands[2].find(card=>suitOf(card)!==suitOf(led))));

const raise=newBridgeBoard(1,sortedDeck);
for(const call of [2,PASS,7,PASS,PASS,PASS]) assert(makeCall(raise,call));
assert.equal(raise.contract.level,2);
assert.equal(raise.contract.declarer,0,'the first bidder to name the denomination declares');
const resetMultiplier=newBridgeBoard();
for(const call of [0,DOUBLE,1,PASS,PASS,PASS]) assert(makeCall(resetMultiplier,call));
assert.equal(resetMultiplier.contract.factor,1,'bidding over a double removes its multiplier');
const passedOut=newBridgeBoard();
for(let rest=4;rest>0;rest--) assert(makeCall(passedOut,PASS));
assert.deepEqual(passedOut.result,{passedOut:true,score:0});
assert.deepEqual(legalCalls(passedOut),[]);

const sample=[
  {seat:0,card:12}, // ace of clubs
  {seat:1,card:40}, // three of spades
  {seat:2,card:24}, // king of diamonds
  {seat:3,card:39}, // two of spades
];
assert.equal(trickWinner(sample,NO_TRUMP),0);
assert.equal(trickWinner(sample,3),1);
const contract=(level,suit,factor=1,vulnerable=false)=>({level,suit,factor,vulnerable});
assert.equal(bridgeScore(contract(4,3),10),420);
assert.equal(bridgeScore(contract(3,NO_TRUMP),10),430);
assert.equal(bridgeScore(contract(3,NO_TRUMP,1,true),8),-100);
assert.equal(bridgeScore(contract(2,2,2),8),470);
assert.equal(bridgeScore(contract(4,3,2),6),-800);
assert.equal(bridgeScore(contract(4,3,4,true),8),-1000);
assert.equal(bridgeScore(contract(6,NO_TRUMP),12),990);
assert.equal(bridgeScore(contract(7,NO_TRUMP,1,true),13),2220);

for(let number=1;number<=80;number++) {
  const board=newBridgeBoard(number);
  let calls=0;
  while(board.phase==='auction' && calls++<150) assert(makeCall(board,bridgeBotCall(board)));
  assert.notEqual(board.phase,'auction','bot auctions terminate');
  const played=new Set();
  while(board.phase==='play') {
    const card=bridgeBotCard(board);
    assert(!played.has(card),'a card may only be played once');
    played.add(card);
    assert(playCard(board,card));
  }
  if(board.result.passedOut) assert.equal(played.size,0);
  else {
    assert.equal(played.size,52);
    assert.equal(board.tricks[0]+board.tricks[1],13);
    assert(board.hands.every(hand=>hand.length===0));
    assert(Number.isInteger(board.result.score));
  }
}

console.log('Verified legal bidding, doubles and redoubles, first-bidder declaration, dummy, follow-suit, trump, duplicate scoring and 80 full deals.');
