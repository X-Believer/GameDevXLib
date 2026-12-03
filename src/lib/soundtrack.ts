type Recording = [id: string, title: string, credit?: string];

interface GameSoundtrack {
  game: string;
  artist: string;
  recordings: Recording[];
}

const catalog: GameSoundtrack[] = [
  {
    game: "原神",
    artist: "Yu-Peng Chen, HOYO-MiX",
    recordings: [
      ["3p19U1rci1sp5NfjReoN7W", "Dawn Winery Theme"],
      ["6MZoXnbjDE2VgUWeMJgrrn", "Genshin Impact Main Theme"],
      ["602vSjoSXpRqpIFdaGEoW1", "Dream Aria - Genshin Impact Main Theme Var."],
      ["4UfRj8ikScFOs2WKzoR6En", "Lone Sojourner"],
      ["5xuPYYd4OAETyttCreFJzd", "Moon in One's Cup"],
      ["0JobBuLW1W123TWkwl6nwu", "Liyue"],
      ["38wUUUqMNEQ6CoA02Uy6Iv", "Good Night, Liyue"],
      ["3Xbcn0kbIWMPfKNigBJf61", "Cozy Leisure Time (Wangshu Daytime)"],
    ],
  },
  {
    game: "绝区零",
    artist: "Sān-Z, HOYO-MiX",
    recordings: [
      ["2SkaRqbFC2Awm7Ft42aKP1", "60%的日常"],
      ["6TFxF9AwudANZ0iW5xU5vq", "60%的遐想"],
      ["4MypQZ99rFIf5OO7gPCOKK", "Wonderland Reverie"],
      ["62OmUhX3LOCp1mpyDCgnbb", "Stars Align", "Sān-Z, HOYO-MiX, Astra Yao"],
      ["4mx756ehrFAIky4IeJKOUa", "Burning Desires"],
      ["0RtYfzwkgj0sOBuZc3NmSK", "Come Alive"],
      ["15W2EuZEIW3AKVSTvgr9lX", "清茗雅韵"],
      ["3oIckKYcEA6RjPtQ17WcpO", "午晴闲闻"],
    ],
  },
  {
    game: "崩坏：星穹铁道",
    artist: "HOYO-MiX",
    recordings: [
      ["4qlqXrta1x3979XvcujWj7", "Space Walk", "HOYO-MiX, 王可鑫"],
      ["0DUjvyUU6afa9splXojxjz", "Star Rail", "HOYO-MiX, 文驰"],
      ["795SxIuCNER8pSlkRBudf5", "Deep Within", "HOYO-MiX, 王可鑫"],
      ["4LiqXhSkVHCdbnDC2KnnGL", "If One Wakes at Midnight"],
      ["5vRij7ATn2nZiAGT9W8S0T", "If I Can Stop One Heart From Breaking - Instrumental"],
      ["3FUaNR2HD1XaeOmw4puhkz", "Hope Is the Thing With Feathers", "Robin, HOYO-MiX, Chevy"],
      ["49xooPdasAQlKhW6Sf1Rhq", "WHITE NIGHT", "Jake Miller, HOYO-MiX"],
    ],
  },
  {
    game: "Minecraft",
    artist: "C418",
    recordings: [
      ["4NsPgRYUdHu2Q5JRNgXYU5", "Sweden"],
      ["1tinoQpYXzpZDrb0BjK1e7", "Wet Hands"],
    ],
  },
  {
    game: "Chrono Trigger",
    artist: "Yasunori Mitsuda",
    recordings: [
      ["1i7WCV3qVAg4QA0RdkYGLM", "やすらぎの日々"],
      ["5FRJEAMIv1bKEC6QFocGG0", "風の憧憬"],
    ],
  },
  {
    game: "Final Fantasy X",
    artist: "Nobuo Uematsu",
    recordings: [
      ["5NP9bhvIp2XGY3Xl0ICAub", "Zanarkand", "Nobuo Uematsu · 2001 游戏原声版"],
      ["161vwLUL78ouzRdfo6MR6k", "Zanarkand (From \"Final Fantasy X\")", "Nobuo Uematsu · A New World 室内乐版"],
    ],
  },
  {
    game: "Journey",
    artist: "Austin Wintory",
    recordings: [
      ["5siZAu2vXYYK1kwD8HMBCq", "Apotheosis"],
      ["6zcP5A5Xv6bvCUpwXrswKa", "Nascence"],
    ],
  },
  {
    game: "Hollow Knight",
    artist: "Christopher Larkin",
    recordings: [
      ["4gCnaT6NKQmR3hqEeHp30t", "Dirtmouth"],
      ["3qVdUR2NQHvGVIZpJdBGaF", "City of Tears"],
    ],
  },
  {
    game: "Celeste",
    artist: "Lena Raine",
    recordings: [
      ["3aPyks5mwx2xnz8FvyDZG5", "Awake"],
      ["11x1BI4T2OBW0LMEUUyXNI", "Quiet and Falling"],
    ],
  },
];

export const soundtrackGroups = catalog.map(({ game, artist, recordings }) => ({
  label: game,
  type: 'sp',
  tracks: recordings.map(([id, title, credit = artist]) => ({
    id,
    game,
    title,
    credit,
    source: `https://open.spotify.com/track/${id}`,
  })),
}));
