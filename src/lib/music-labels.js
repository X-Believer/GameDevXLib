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
};
const chineseNames = Object.fromEntries(Object.entries(gameNames).map(([zh,en]) => [en,zh]));

export function musicGame(game, english) {
  return (english ? gameNames[game] : chineseNames[game]) || game;
}

export function musicAlbum(game, kind, english) {
  return musicGame(game, english) + (kind === 'sp' ? ' · Spotify' : '');
}
