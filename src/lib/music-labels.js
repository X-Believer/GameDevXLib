const gameNames = {
  '原神':'Genshin Impact',
  '绝区零':'Zenless Zone Zero',
  '崩坏：星穹铁道':'Honkai: Star Rail',
  '韦诺之战':'The Battle for Wesnoth',
  '阅读配乐选辑':'Reading Music',
  '星际拓荒':'Outer Wilds',
  '星露谷物语':'Stardew Valley',
  '尼尔：自动人形':'NieR:Automata',
  '传送门 2':'Portal 2',
  '哈迪斯':'Hades',
  '通过链接播放':'Shared link',
  '光与影：33 号远征队':'Clair Obscur: Expedition 33',
  '空洞骑士：丝之歌':'Hollow Knight: Silksong',
  '羊蹄山之魂':'Ghost of Yōtei',
  '死亡搁浅 2：冥滩之上':'Death Stranding 2: On the Beach',
  '博德之门 3':"Baldur's Gate 3",
  '艾尔登法环':'Elden Ring',
  '战神：诸神黄昏':'God of War Ragnarök',
  '赛博朋克 2077':'Cyberpunk 2077',
  '对马岛之魂':'Ghost of Tsushima',
  '奥日与萤火意志':'Ori and the Will of the Wisps',
  '死亡搁浅':'Death Stranding',
  '空洞骑士':'Hollow Knight',
  '蔚蓝':'Celeste',
};
const chineseNames = Object.fromEntries(Object.entries(gameNames).map(([zh,en]) => [en,zh]));

export function musicGame(game, english) {
  return (english ? gameNames[game] : chineseNames[game]) || game;
}

export function musicAlbum(game, kind, english) {
  return musicGame(game, english) + (kind === 'sp' ? ' · Spotify' : '');
}
