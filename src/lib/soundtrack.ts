import catalog from './soundtrack-catalog.json';

export const soundtrackGroups = catalog.map(({ game, recordings }) => ({
  label: game,
  type: 'sp',
  tracks: recordings.map(([id, title, credit]) => ({
    id,
    game,
    title,
    credit,
    source: `https://open.spotify.com/track/${id}`,
  })),
}));
