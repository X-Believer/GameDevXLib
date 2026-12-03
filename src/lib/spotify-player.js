const sdkUrl = 'https://open.spotify.com/embed/iframe-api/v1';
let sdk;

function getSdk() {
  sdk ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    let timer;
    function finish(api) {
      clearTimeout(timer);
      delete window.onSpotifyIframeApiReady;
      script.onerror = null;
      if (api) resolve(api);
      else {
        script.remove();
        reject(new Error('Spotify Embed SDK unavailable'));
      }
    }
    window.onSpotifyIframeApiReady = finish;
    script.src = sdkUrl;
    script.onerror = () => finish();
    timer = setTimeout(() => finish(), 12000);
    document.head.append(script);
  }).catch(error => {
    sdk = undefined;
    throw error;
  });
  return sdk;
}

export function createSpotifyPlayer({ host, progress, playing, hint, ended }) {
  let current;

  function dispose() {
    const state = current;
    current = undefined;
    if (!state) return;
    clearTimeout(state.timer);
    state.controller?.destroy();
    state.node.remove();
  }

  function fallback(state, status) {
    clearTimeout(state.timer);
    state.wanted = false;
    playing(false);
    hint(status);
  }

  function play(state) {
    if (!state.ready || !state.wanted) return;
    clearTimeout(state.timer);
    state.timer = setTimeout(() => {
      if (state === current && !state.active) fallback(state, 'ready');
    }, 4200);
    state.controller.play();
  }

  function readPlayback(state, { isPaused, isBuffering, position, duration }) {
    if (state !== current || typeof isPaused !== 'boolean') return;
    const finished = state.wanted && state.started && isPaused && !isBuffering &&
      duration > 0 && (position >= duration - 350 ||
        (position <= 750 && state.position > 0 && state.position >= duration - 1750));
    if (Number.isFinite(position)) state.position = position;
    progress(position / 1000, duration / 1000);
    if (finished) {
      state.started = state.active = state.wanted = false;
      clearTimeout(state.timer);
      playing(false);
      if (state.managed) ended();
      return;
    }
    if (!isPaused && !isBuffering) {
      // A previous play message can arrive immediately after a video pauses us.
      if (performance.now() < state.suppressUntil) {
        state.controller.pause();
        return;
      }
      state.started = state.active = state.wanted = true;
      clearTimeout(state.timer);
      playing(true);
      hint('audioReady');
    } else if (isPaused && !isBuffering && state.active) {
      state.active = state.wanted = false;
      playing(false);
    }
  }

  async function load({ id, entity = 'track', managed }) {
    dispose();
    const node = document.createElement('div');
    host.append(node);
    const state = current = { node, managed, wanted: true, ready: false, position: 0 };
    hint('connecting');
    try {
      const api = await getSdk();
      if (state !== current) return;
      state.timer = setTimeout(() => {
        if (state === current && !state.ready) fallback(state, 'failed');
      }, 12000);
      api.createController(node, { uri: 'spotify:' + entity + ':' + id, height: entity === 'track' ? 152 : 352, width: '100%' }, controller => {
        if (state !== current) {
          controller.destroy();
          return;
        }
        state.controller = controller;
        controller.addListener('ready', () => {
          if (state !== current) return;
          state.ready = true;
          clearTimeout(state.timer);
          if (state.wanted) play(state);
        });
        controller.addListener('playback_update', ({ data }) => readPlayback(state, data));
      });
    } catch {
      if (state === current) fallback(state, 'failed');
    }
  }

  return {
    load,
    dispose,
    start() {
      if (!current?.ready) return false;
      current.suppressUntil = 0;
      current.wanted = true;
      play(current);
      return true;
    },
    pause() {
      if (!current) return;
      clearTimeout(current.timer);
      current.active = current.wanted = false;
      current.suppressUntil = performance.now() + 900;
      current.controller?.pause();
    },
    seek(seconds) { current?.controller?.seek(seconds); },
    repeat() {
      if (!current?.ready) return;
      current.position = 0;
      current.suppressUntil = 0;
      current.controller.seek(0);
      current.wanted = true;
      play(current);
    },
  };
}
