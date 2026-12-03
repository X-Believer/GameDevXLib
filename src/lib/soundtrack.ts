const wildfireCommit = '61a3b9507d974084e6badb88a0826bd89a6d5b8b';
const wildfireAudio = `https://raw.githubusercontent.com/0ad/0ad/${wildfireCommit}/binaries/data/mods/public/audio/music/`;
const wesnothCommit = '0e51d3a4435901aa904ab6811ff7c35108f63e0f';
const wesnothAudio = `https://raw.githubusercontent.com/wesnoth/wesnoth/${wesnothCommit}/data/core/music/`;

const manaMusicCommit = '444e7b1d7775e69d539356520ca0cecd2c1b1e4a';
const manaMusicRepository = 'themanaworld/tmw-music';

interface Track {
  id: string;
  game: string;
  title: string;
  credit: string;
  source: string;
  audio?: string;
}

const wildfireTracks: [string, string][] = [
  ['Albian_Nocturne', 'Albian Nocturne'],
  ['Along_the_Nile', 'Along the Nile'],
  ['As_Seasons_Change', 'As Seasons Change'],
  ['Eastern_Dreams', 'Eastern Dreams'],
  ['Elysian_Fields', 'Elysian Fields'],
  ['Harvest_Moon', 'Harvest Moon'],
  ['Highland_Mist', 'Highland Mist'],
  ['Mediterranean_Waves', 'Mediterranean Waves'],
  ['Mountain_Idyll', 'Mountain Idyll'],
];

const wesnothTracks: [string, string, string, string][] = [
  ['journeys_end', "Journey’s End", 'Mattias Westlund', 'GPL-2.0-or-later'],
  ['return_to_wesnoth', 'Return to Wesnoth', 'Mattias Westlund', 'CC BY-SA 4.0'],
  ['silvan_sanctuary', 'Silvan Sanctuary', 'Mattias Westlund', 'GPL-2.0-or-later'],
  ['traveling_minstrels', 'Traveling Minstrels', 'Mattias Westlund', 'GPL-2.0-or-later'],
  ['wanderer', 'Still Another Wanderer', 'Timothy Pinkham', 'GPL-2.0-or-later'],
  ['knolls', 'The Knolls of Doldesh', 'Timothy Pinkham', 'GPL-2.0-or-later'],
];

const manaTracks = [
  { file: 'birdsong', title: 'Birdsong', artist: 'Ledmitz', licenseLine: 20 },
  { file: 'clouds_calling', title: 'Clouds Calling', artist: 'Dariunas · 循环编辑 Ledmitz', licenseLine: 24 },
  { file: 'dreary_day', title: 'DrearyDay', artist: 'Ledmitz', licenseLine: 26 },
  { file: 'sail_away', title: 'Sail Away', artist: 'Jose. S & Dakota. D (Chicka-Maria)', licenseLine: 41 },
];

const audioTracks: Track[] = [
  ...wildfireTracks.map(([id, title]) => ({
    id, title, game: '0 A.D.', credit: 'Wildfire Games 原声团队 · CC BY-SA 3.0',
    source: 'https://play0ad.com/media/music/', audio: wildfireAudio + id + '.ogg',
  })),
  ...wesnothTracks.map(([id, title, artist, license]) => ({
    id, title, game: '韦诺之战', credit: artist + ' · ' + license,
    source: `https://github.com/wesnoth/wesnoth/blob/${wesnothCommit}/data/core/music/${id}.ogg`,
    audio: wesnothAudio + id + '.ogg',
  })),
  ...manaTracks.map(({ file, title, artist, licenseLine }) => ({
    id: 'tmw_' + file, title, game: 'The Mana World', credit: artist + ' · CC BY-SA 3.0',
    source: `https://github.com/${manaMusicRepository}/blob/${manaMusicCommit}/music-license.md#L${licenseLine}`,
    audio: `https://raw.githubusercontent.com/${manaMusicRepository}/${manaMusicCommit}/${file}.ogg`,
  })),
];

const videoRecordings = [
  ['L9aLXYcY54k', '原神', 'Genial Breeze of Hope', 'Genshin Impact'],
  ['RuXa_yxZMGI', '原神', 'Nod-Krai Main Theme · 现场', 'Genshin Impact'],
  ['t1O7LpOTBfM', '原神', '璃月原声 · Glazed Moon Over the Tides（整碟）', 'Genshin Impact'],
  ['qZ9DaB7xRZs', '原神', '枫丹交响乐现场', 'Genshin Impact'],
  ['zR3z8GtJB5A', '绝区零', 'Come Alive', 'Zenless Zone Zero'],
  ['8DsNRWy3Q0Q', '绝区零', 'Burning Desires · 日语版', 'ゼンレスゾーンゼロ 官方频道'],
  ['ImZtQKgfi4U', '绝区零', 'Stars Align · 日语频道版', 'ゼンレスゾーンゼロ 官方频道'],
  ['QBGEahKfeco', '绝区零', 'chaos.exe', 'Zenless Zone Zero'],
  ['U7W8QR9fsFw', '崩坏：星穹铁道', 'WHITE NIGHT · 英语版', 'Honkai: Star Rail'],
  ['7m8OSE7n-jY', '崩坏：星穹铁道', 'Hope Is the Thing With Feathers', '崩壊：スターレイル 官方频道'],
];

const spotifyRecordings = [
  ['4NsPgRYUdHu2Q5JRNgXYU5', 'Minecraft', 'Sweden', 'C418'],
  ['1i7WCV3qVAg4QA0RdkYGLM', 'Chrono Trigger', 'やすらぎの日々', '光田康典'],
  ['161vwLUL78ouzRdfo6MR6k', 'Final Fantasy X', 'Zanarkand', '植松伸夫'],
  ['5siZAu2vXYYK1kwD8HMBCq', 'Journey', 'Apotheosis', 'Austin Wintory'],
  ['4gCnaT6NKQmR3hqEeHp30t', 'Hollow Knight', 'Dirtmouth', 'Christopher Larkin'],
  ['3aPyks5mwx2xnz8FvyDZG5', 'Celeste', 'Awake', 'Lena Raine'],
];

export const soundtrackGroups: { type: string; label: string; tracks: Track[] }[] = [
  { type: 'ogg', label: '免会员音频 · 可收起续播', tracks: audioTracks },
  { type: 'yt', label: '官方公开视频 · 展开观看', tracks: videoRecordings.map(([id, game, title, credit]) => ({
    id, game, title, credit, source: 'https://www.youtube.com/watch?v=' + id,
  })) },
  { type: 'sp', label: 'Spotify · 部分账号仅试听', tracks: spotifyRecordings.map(([id, game, title, credit]) => ({
    id, game, title, credit, source: 'https://open.spotify.com/track/' + id,
  })) },
];
