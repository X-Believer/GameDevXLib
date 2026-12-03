const gameNames = {
  '原神':'Genshin Impact',
  '绝区零':'Zenless Zone Zero',
  '崩坏：星穹铁道':'Honkai: Star Rail',
  '韦诺之战':'The Battle for Wesnoth',
  '阅读配乐选辑':'Reading Music',
};
const chineseNames = Object.fromEntries(Object.entries(gameNames).map(([zh,en]) => [en,zh]));

export function musicGame(game, english) {
  return (english ? gameNames[game] : chineseNames[game]) || game;
}

export function musicAlbum(game, kind, english) {
  return musicGame(game, english) + (kind === 'sp' ? ' · Spotify' : '');
}
