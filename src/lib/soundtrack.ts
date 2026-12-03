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
  {
    game: "星际拓荒",
    artist: "Andrew Prahlow",
    recordings: [
      ["3BIf974vl0lIEo3EY1XvD1", "Timber Hearth"],
      ["607Rub0edH75AmHEIsuw8N", "Travelers"],
      ["6Pk74EH6WUornCtIoP12jE", "14.3 Billion Years"],
    ],
  },
  {
    game: "星露谷物语",
    artist: "ConcernedApe",
    recordings: [
      ["335Blw6tg6mJzQxK9dRbrt", "Spring (It's a Big World Outside)"],
      ["5WgxfuPPB3JFR2t7kcpFZG", "Fall (The Smell of Mushroom)"],
      ["1MlK3Z02sxt3yfa2TGONPz", "Winter (The Wind Can Be Still)"],
    ],
  },
  {
    game: "尼尔：自动人形",
    artist: "岡部啓一",
    recordings: [
      ["6yXoNWyJ3HK0QhDfHyQsvS", "遺サレタ場所/斜光"],
      ["0EU4c6H3sSG6Rne1zt1hyE", "穏ヤカナ眠リ"],
      ["5oXa1CMFWQJxAYvOMd6sT4", "遊園施設", "帆足圭吾"],
    ],
  },
  {
    game: "UNDERTALE",
    artist: "Toby Fox",
    recordings: [
      ["6eQ3H5tlCt8EkAXH6Tk0Ez", "Home"],
      ["6prW94U99Zv62ZZEEhXqls", "Waterfall"],
      ["02lsfhthNFGv3zt9XpfKEd", "Undertale"],
    ],
  },
  {
    game: "传送门 2",
    artist: "Aperture Science Psychoacoustic Laboratories",
    recordings: [
      ["3xhGbvL3pAmnTvRKiTPZeE", "Science Is Fun"],
      ["2FxtYV7c6v7Hv8R0DCmGlQ", "The Future Starts with You"],
    ],
  },
  {
    game: "哈迪斯",
    artist: "Darren Korb",
    recordings: [
      ["5iCtC7i8OEakr9Z1JGyCAk", "The House of Hades"],
      ["2hPs1cdtXJUIsSLimpLqra", "Out of Tartarus"],
      ["6NzMKNFYwmLGxQZvZRbPIy", "Good Riddance (feat. Ashley Barrett)", "Darren Korb, Ashley Barrett"],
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
