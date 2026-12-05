import readingTracks from './reading-soundtrack.json';

const attribution = { name: 'CC BY 4.0', href: 'https://creativecommons.org/licenses/by/4.0/' };
const cc0 = { name: 'CC0 1.0', href: 'https://creativecommons.org/publicdomain/zero/1.0/' };
const shareAlike3 = { name: 'CC BY-SA 3.0', href: 'https://creativecommons.org/licenses/by-sa/3.0/' };

const zeroAD = 'https://github.com/0ad/0ad/tree/61a3b9507d974084e6badb88a0826bd89a6d5b8b/binaries/data/mods/public/audio';
const manaWorld = 'https://github.com/themanaworld/tmw-music/blob/444e7b1d7775e69d539356520ca0cecd2c1b1e4a/music-license.md';

export const openSoundtrack = [
  {id:'tsmn-somber-piano', game:'阅读配乐选辑', title:'Somber Piano Composition 2', credit:'Thomas McGrath', source:'https://pixabay.com/music/solo-piano-somber-piano-composition-2-with-melodic-high-notes-10093/', license:cc0},
  ...readingTracks.map(([id,title,isrc])=>({
    id, title, game:'阅读配乐选辑', credit:'Kevin MacLeod (incompetech.com)',
    source:'https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc='+isrc,
    license:attribution,
  })),
  {id:'0ad-albian-nocturne', game:'0 A.D.', title:'Albian Nocturne', credit:'Wildfire Games', source:zeroAD, license:shareAlike3},
  {id:'0ad-as-seasons-change', game:'0 A.D.', title:'As Seasons Change', credit:'Wildfire Games', source:zeroAD, license:shareAlike3},
  {id:'0ad-elysian-fields', game:'0 A.D.', title:'Elysian Fields', credit:'Omri Lahav / Wildfire Games', source:zeroAD, license:shareAlike3},
  {id:'0ad-highland-mist', game:'0 A.D.', title:'Highland Mist', credit:'Omri Lahav, Shir-Ran Yinon / Wildfire Games', source:zeroAD, license:shareAlike3},
  {id:'tmw-birdsong', game:'The Mana World', title:'Birdsong', credit:'Ledmitz', source:manaWorld+'#L20', license:shareAlike3},
  {id:'tmw-clouds-calling', game:'The Mana World', title:'Clouds Calling', credit:'Dariunas / Ledmitz', source:manaWorld+'#L24', license:shareAlike3},
  {id:'tmw-dreary-day', game:'The Mana World', title:'Dreary Day', credit:'Ledmitz', source:manaWorld+'#L26', license:shareAlike3},
  {id:'tmw-sail-away', game:'The Mana World', title:'Sail Away', credit:'Jose. S & Dakota. D (Chicka-Maria)', source:manaWorld+'#L41', license:shareAlike3},
];
